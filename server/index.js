import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import * as ENV from "./config.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const { JWT_SECRET } = ENV;

const app = express();

app.use(express.json());
// CORS: only the client URL (from .env) can call this server
const corsOptions = {
  origin: ENV.CLIENT_URL,
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
};
app.use(cors(corsOptions));

// Serve static files from the uploads directory

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use("/uploads", express.static(__dirname + "/uploads"));

// Set up multer for file storage

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Create multer instance

const upload = multer({ storage: storage });

// Database Connection string
const dbConnectionString = `mongodb+srv://${ENV.DB_USER}:${ENV.DB_PASSWORD}@${ENV.DB_CLUSTER}/${ENV.DB_NAME}?retryWrites=true&w=majority&appName=PostITCluster`;
mongoose
  .connect(dbConnectionString)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.log("Database connection error: " + err));

// ==================== SCHEMAS & MODELS ====================

// 1. Appointment Schema & Model
const AppointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  patientEmail: { type: String, required: true },
  doctor: { type: String, required: true },
  appointmentDate: { type: Date, required: true },
  appointmentType: { type: String, required: true },
  services: [String],
  profilePic: { type: String, default: "" },
  totalFee: { type: Number, required: true },
  isConfirmed: { type: Boolean, default: true },
});
const AppointmentModel = mongoose.model("appointments", AppointmentSchema);

// 2. User Schema & Model
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  userType: { type: String, default: "user" },
  registrationDate: { type: Date, default: Date.now },
});
const UserModel = mongoose.model("users", UserSchema);

// ==================== APIS / ROUTES ====================

// 1. Register New User
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const userEmail = email.trim().toLowerCase();

    const existingUser = await UserModel.findOne({
      email: userEmail,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserModel({
      name: name.trim(),
      email: userEmail,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: "Registration successful",
    });
  } catch (err) {
    res.status(500).json({
      message: "Registration failed",
      error: err.message,
    });
  }
});

// 2. Login User
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password",
      });
    }

    const userEmail = email.trim().toLowerCase();

    const user = await UserModel.findOne({
      email: userEmail,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        userType: user.userType,
      },
      JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Login failed",
      error: err.message,
    });
  }
});

// 3. Add New Appointment (Create with Validation & Business Logic)

app.post("/addAppointment", upload.single("profilePic"), async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      doctor,
      appointmentDate,
      appointmentType,
    } = req.body;

    const services = JSON.parse(req.body.services || "[]");

    // Get uploaded profile picture
    let profilePic = "";

    if (req.file) {
      profilePic = req.file.filename;
    }

    // Server-Side Validation
    if (!patientName || !patientEmail || !doctor || !appointmentDate) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    const email = patientEmail.trim().toLowerCase();

    // Check email
    const emailExists = await AppointmentModel.findOne({
      patientEmail: email,
    });

    if (emailExists) {
      return res.status(400).json({
        message: "This email is already used by another appointment",
      });
    }

    // Business Logic / Server Calculation
    let baseFee = appointmentType === "Online" ? 15 : 25;
    let serviceFee = (services ? services.length : 0) * 10;
    let totalFee = baseFee + serviceFee;

    const newAppointment = new AppointmentModel({
      patientName,
      patientEmail: email,
      doctor,
      appointmentDate,
      appointmentType,
      services,
      profilePic,
      totalFee,
      isConfirmed: true,
    });

    await newAppointment.save();

    res.status(200).json({
      message: "Appointment added successfully",
      appointment: newAppointment,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error adding appointment",
      error: err.message,
    });
  }
});

// 4. Get All Appointments (Read)
app.get("/getAppointments", async (req, res) => {
  try {
    const appointments = await AppointmentModel.find();
    res.status(200).json(appointments);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching appointments", error: err.message });
  }
});

// 5. Update Appointment (Update)
app.put("/updateAppointment/:id", async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      doctor,
      appointmentDate,
      appointmentType,
      services,
    } = req.body;

    if (!patientName || !patientEmail || !doctor || !appointmentDate) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    const email = patientEmail.trim().toLowerCase();

    const emailExists = await AppointmentModel.findOne({
      patientEmail: email,
      _id: { $ne: req.params.id },
    });
    if (emailExists) {
      return res
        .status(400)
        .json({ message: "This email is already used by another appointment" });
    }

    let baseFee = appointmentType === "Online" ? 15 : 25;
    let serviceFee = (services ? services.length : 0) * 10;
    let totalFee = baseFee + serviceFee;

    const updatedAppointment = await AppointmentModel.findByIdAndUpdate(
      req.params.id,
      {
        patientName,
        patientEmail: email,
        doctor,
        appointmentDate,
        appointmentType,
        services,
        totalFee,
      },
      { new: true },
    );

    if (!updatedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({
      message: "Appointment updated successfully",
      appointment: updatedAppointment,
    });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error updating appointment", error: err.message });
  }
});

// 6. Delete Appointment (Delete)
app.delete("/deleteAppointment/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await AppointmentModel.findByIdAndDelete(id);
    res.status(200).json({ message: "Appointment deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error deleting appointment", error: err.message });
  }
});

// 7. Get All Users / Patients
app.get("/getUsers", async (req, res) => {
  try {
    const users = await UserModel.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching users", error: err.message });
  }
});

// 8. Delete User
app.delete("/deleteUser/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await UserModel.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error deleting user", error: err.message });
  }
});

// Server Start
const port = ENV.PORT || 3001;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
