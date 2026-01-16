import React, { useState, useEffect } from "react";
import "../Admin/admin.css";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    room: "",
    hostel: "",
    phone: "",
  });

  // Fetch real data from the backend
  const fetchStudents = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/students/all-students");
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="admin-content">
      <div className="student-header">
        <h2 className="page-title">Student List</h2>
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Student
        </button>
      </div>

      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Room No.</th>
            <th>Hostel Name</th> {/* Changed from Block */}
            <th>Phone Number</th> {/* Changed from Status */}
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.full_name}</td>
              <td>{student.room_number || "N/A"}</td>
              <td>{student.hostel_name}</td> {/* Database column: hostel_name */}
              <td>{student.phone_number}</td> {/* Database column: phone_number */}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal remains the same, just update labels if needed */}
    </div>
  );
};

export default StudentList;