import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  getAppointments,
  deleteAppointment,
} from "../Features/appointmentSlice";
import { Container, Table, Button } from "reactstrap";
import * as ENV from "../config";

const MyAppointments = () => {
  const dispatch = useDispatch();
  const { appointments, loading } = useSelector((state) => state.appointments);

  useEffect(() => {
    dispatch(getAppointments());
  }, [dispatch]);

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      dispatch(deleteAppointment(id));
    }
  };

  return (
    <Container className="mt-4">
      <h2>My Appointments</h2>

      {loading ? (
        <p>Loading appointments...</p>
      ) : (
        <Table bordered responsive>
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
            {appointments && appointments.length > 0 ? (
              appointments.map((item) => (
                <tr key={item._id}>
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

                  <td>{item.patientName}</td>

                  <td>{item.doctor}</td>

                  <td>{new Date(item.appointmentDate).toLocaleDateString()}</td>

                  <td>{item.appointmentType}</td>

                  <td>{item.totalFee} OMR</td>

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

export default MyAppointments;
