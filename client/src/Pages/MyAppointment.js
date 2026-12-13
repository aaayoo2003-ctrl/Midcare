import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  getAppointments,
  deleteAppointment,
} from "../Features/appointmentSlice";
import { Container, Table, Button } from "reactstrap";
import * as ENV from "../config";

// My Appointments page component
const MyAppointments = () => {
  // Initialize Redux dispatch
  const dispatch = useDispatch();

  // Get appointments and loading state from Redux store
  const { appointments, loading } = useSelector((state) => state.appointments);

  // Fetch appointments when the component loads
  useEffect(() => {
    dispatch(getAppointments());
  }, [dispatch]);

  // Function to handle appointment cancellation
  const handleCancel = (id) => {
    // Ask the user to confirm before cancelling
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      // Send delete request using Redux
      dispatch(deleteAppointment(id));
    }
  };

  // Display the appointments table
  return (
    <Container className="mt-4">
      <h2>My Appointments</h2>

      {/* Display loading message or appointments table */}
      {loading ? (
        <p>Loading appointments...</p>
      ) : (
        <Table bordered responsive>
          {/* Table column headings */}
          <thead>
            <tr>
              <th>Photo</th>
              <th>Patient Name</th>
              <th>Doctor</th>
              <th>Date</th>
              <th>Type</th>
              <th>Fee (OMR)</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {/* Display appointments if available */}
            {appointments && appointments.length > 0 ? (
              appointments.map((item) => (
                <tr key={item._id}>
                  {/* Display patient photo if available */}
                  <td>
                    {item.profilePic ? (
                      <img
                        src={`${ENV.SERVER_URL}/uploads/${item.profilePic}`}
                        alt="Patient"
                        width="60"
                        height="60"
                        style={{ objectFit: "cover", borderRadius: "50%" }}
                      />
                    ) : (
                      "No photo"
                    )}
                  </td>

                  {/* Display patient and appointment details */}
                  <td>{item.patientName}</td>

                  <td>{item.doctor}</td>

                  <td>{new Date(item.appointmentDate).toLocaleDateString()}</td>

                  <td>{item.appointmentType}</td>

                  <td>{item.totalFee} OMR</td>

                  {/* Edit and cancel appointment actions */}
                  <td>
                    <Link to={`/edit-appointment/${item._id}`}>
                      <Button color="primary" size="sm" className="me-2">
                        Edit
                      </Button>
                    </Link>

                    <Button
                      color="danger"
                      size="sm"
                      onClick={() => handleCancel(item._id)}
                    >
                      Cancel
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              /* Display message when no appointments are found */
              <tr>
                <td colSpan="7" className="text-center">
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

// Export MyAppointments component
export default MyAppointments;
