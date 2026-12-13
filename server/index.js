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

// Get JWT secret from configuration
const { JWT_SECRET } = ENV;

// Create Express application
const app = express();

// Enable JSON request body parsing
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
  // Set the upload destination
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  // Set the uploaded file name
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// Create multer instance
const upload = multer({ storage: storage });

// Database Connection string
const dbConnectionString = `mongodb+srv://${ENV.DB_USER}:${ENV.DB_PASSWORD}@${ENV.DB_CLUSTER}/${ENV.DB_NAME}?retryWrites=true&w=majority&appName=PostITCluster`;

// Connect to MongoDB database
mongoose
  .connect(dbConnectionString)
  .then(() => console.log("Database connected successfully"))
  .catch((err) => console.log("Database connection error: " + err));

// ==================== SCHEMAS & MODELS ====================

// 1. Appointment Schema & Model
// Define the structure of appointment documents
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

// Create appointment model
const AppointmentModel = mongoose.model("appointments", AppointmentSchema);

// 2. User Schema & Model
// Define the structure of user documents
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  userType: { type: String, default: "user" },
  registrationDate: { type: Date, default: Date.now },
});

// Create user model
const UserModel = mongoose.model("users", UserSchema);

// ==================== APIS / ROUTES ====================

// 1. Register New User
// Handle user registration
app.post("/register", async (req, res) => {
  try {
    // Get registration data from request body
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    // Convert email to lowercase and remove extra spaces
    const userEmail = email.trim().toLowerCase();

    // Check if the email is already registered
    const existingUser = await UserModel.findOne({
      email: userEmail,
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = new UserModel({
      name: name.trim(),
      email: userEmail,
      password: hashedPassword,
    });

    // Save the new user in the database
    await newUser.save();

    // Send registration success response
    res.status(201).json({
      message: "Registration successful",
    });
  } catch (err) {
    // Handle registration errors
    res.status(500).json({
      message: "Registration failed",
      error: err.message,
    });
  }
});

// 2. Login User
// Handle user login
app.post("/login", async (req, res) => {
  try {
    // Get login data from request body
    const { email, password } = req.body;

    // Validate required fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password",
      });
    }

    // Convert email to lowercase and remove extra spaces
    const userEmail = email.trim().toLowerCase();

    // Find user by email
    const user = await UserModel.findOne({
      email: userEmail,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Compare entered password with hashed password
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate JWT token for the logged-in user
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        userType: user.userType,
      },
      JWT_SECRET,
      { expiresIn: "1d" },
    );

    // Send login success response with token and user data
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
    // Handle login errors
    res.status(500).json({
      message: "Login failed",
      error: err.message,
    });
  }
});

// 3. Add New Appointment (Create with Validation & Business Logic)
// Handle new appointment creation and profile picture upload
app.post("/addAppointment", upload.single("profilePic"), async (req, res) => {
  try {
    // Get appointment data from request body
    const {
      patientName,
      patientEmail,
      doctor,
      appointmentDate,
      appointmentType,
    } = req.body;

    // Convert services data from JSON string to array
    const services = JSON.parse(req.body.services || "[]");

    // Get uploaded profile picture
    let profilePic = "";

    if (req.file) {
      profilePic = req.file.filename;
    }

    // Server-Side Validation
    // Check required appointment fields
    if (!patientName || !patientEmail || !doctor || !appointmentDate) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    // Convert patient email to lowercase and remove extra spaces
    const email = patientEmail.trim().toLowerCase();

    // Check email
    // Check if the email is already used by another appointment
    const emailExists = await AppointmentModel.findOne({
      patientEmail: email,
    });

    if (emailExists) {
      return res.status(400).json({
        message: "This email is already used by another appointment",
      });
    }

    // Business Logic / Server Calculation
    // Calculate the base fee according to appointment type
    let baseFee = appointmentType === "Online" ? 15 : 25;

    // Calculate additional service fees
    let serviceFee = (services ? services.length : 0) * 10;

    // Calculate the total appointment fee
    let totalFee = baseFee + serviceFee;

    // Create a new appointment document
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

    // Save the appointment in the database
    await newAppointment.save();

    // Send appointment creation success response
    res.status(200).json({
      message: "Appointment added successfully",
      appointment: newAppointment,
    });
  } catch (err) {
    // Handle appointment creation errors
    res.status(500).json({
      message: "Error adding appointment",
      error: err.message,
    });
  }
});

// 4. Get All Appointments (Read)
// Fetch all appointments from the database
app.get("/getAppointments", async (req, res) => {
  try {
    const appointments = await AppointmentModel.find();
    res.status(200).json(appointments);
  } catch (err) {
    // Handle errors while fetching appointments
    res
      .status(500)
      .json({ message: "Error fetching appointments", error: err.message });
  }
});

// 5. Update Appointment (Update)
// Handle appointment updates
app.put("/updateAppointment/:id", async (req, res) => {
  try {
    // Get updated appointment data from request body
    const {
      patientName,
      patientEmail,
      doctor,
      appointmentDate,
      appointmentType,
      services,
    } = req.body;

    // Validate required fields
    if (!patientName || !patientEmail || !doctor || !appointmentDate) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields" });
    }

    // Convert patient email to lowercase and remove extra spaces
    const email = patientEmail.trim().toLowerCase();

    // Check if the email is used by another appointment
    const emailExists = await AppointmentModel.findOne({
      patientEmail: email,
      _id: { $ne: req.params.id },
    });
    if (emailExists) {
      return res
        .status(400)
        .json({ message: "This email is already used by another appointment" });
    }

    // Calculate the base fee according to appointment type
    let baseFee = appointmentType === "Online" ? 15 : 25;

    // Calculate additional service fees
    let serviceFee = (services ? services.length : 0) * 10;

    // Calculate the total appointment fee
    let totalFee = baseFee + serviceFee;

    // Update the appointment using its ID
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

    // Check if the appointment exists
    if (!updatedAppointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Send appointment update success response
    res.status(200).json({
      message: "Appointment updated successfully",
      appointment: updatedAppointment,
    });
  } catch (err) {
    // Handle appointment update errors
    res
      .status(500)
      .json({ message: "Error updating appointment", error: err.message });
  }
});

// 6. Delete Appointment (Delete)
// Delete an appointment using its ID
app.delete("/deleteAppointment/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await AppointmentModel.findByIdAndDelete(id);
    res.status(200).json({ message: "Appointment deleted successfully" });
  } catch (err) {
    // Handle appointment deletion errors
    res
      .status(500)
      .json({ message: "Error deleting appointment", error: err.message });
  }
});

// 7. Get All Users / Patients
// Fetch all users without their passwords
app.get("/getUsers", async (req, res) => {
  try {
    const users = await UserModel.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    // Handle errors while fetching users
    res
      .status(500)
      .json({ message: "Error fetching users", error: err.message });
  }
});

// 8. Delete User
// Delete a user using their ID
app.delete("/deleteUser/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await UserModel.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    // Handle user deletion errors
    res
      .status(500)
      .json({ message: "Error deleting user", error: err.message });
  }
});

// Server Start
// Set server port and start the Express server
const port = ENV.PORT || 3001;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
