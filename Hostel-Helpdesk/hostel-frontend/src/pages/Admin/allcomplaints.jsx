import React from "react";
import "../Admin/admin.css";

const AllComplaints = () => {
  return (
    <div className="admin-content">
      <h2 className="page-title">All Complaints</h2>

      <table className="complaints-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Room</th>
            <th>Issue</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>Aarav Mehta</td>
            <td>A-203</td>
            <td>Water leakage</td>
            <td>
              <span className="status-pending">Pending</span>
            </td>
          </tr>

          <tr>
            <td>2</td>
            <td>Neha Patel</td>
            <td>B-118</td>
            <td>Light not working</td>
            <td>
              <span className="status-resolved">Resolved</span>
            </td>
             </tr>
              <tr>
            <td>3</td>
            <td>Kirtika singh</td>
            <td>B-220</td>
            <td>fan is not working</td>
            <td>
              <span className="status-resolved">Resolved</span>
            </td>
             </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AllComplaints;
