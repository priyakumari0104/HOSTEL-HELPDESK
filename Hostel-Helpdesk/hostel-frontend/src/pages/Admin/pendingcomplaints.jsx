import React from "react";
import "../Admin/admin.css";

const PendingComplaints = () => {
  const pending = [
    { id: 102, student: "Neha Singh", room: "B-110", issue: "Light not working", days: "1 day ago" },
    { id: 104, student: "Sanya Verma", room: "A-118", issue: "Window broken", days: "2 days ago" },
  ];

  return (
    <div className="admin-content">
      <h2 className="page-title">Pending Complaints</h2>

      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Room</th>
            <th>Issue</th>
            <th>Reported</th>
          </tr>
        </thead>

        <tbody>
          {pending.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.student}</td>
              <td>{p.room}</td>
              <td>{p.issue}</td>
              <td>{p.days}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PendingComplaints;
