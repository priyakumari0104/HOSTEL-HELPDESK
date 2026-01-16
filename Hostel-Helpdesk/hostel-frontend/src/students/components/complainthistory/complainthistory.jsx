import React, { useState } from "react";
import "./complainthistory.css";

const ComplaintHistory = () => {
  // Dummy history data (replace later with backend API)
  const historyData = [
    {
      id: "1",
      date: "2025-12-20",
      category: "Water leakage",
      status: "pending"
    },
    {
      id: "2",
      date: "2025-12-18",
      category: "Fan not working",
      status: "Pending"
    },
    {
      id: "3",
      date: "2025-12-19",
      category: "Light fuse",
      status: "Pending"
    },
{
      id: "4",
      date: "2025-12-15",
      category: "window broken",
      status: "Pending"
    },
{
      id: "5",
      date: "2025-12-20",
      category: "light fuse",
      status: "Pending"
    },
  ];

  return (
    <div className="history-container">
      <h2>Your Complaint History</h2>

      <table className="history-table">
        <thead>
          <tr>
            <th>Complaint ID</th>
            <th>Date</th>
            <th>Category</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {historyData.map((item, index) => (
            <tr key={index}>
              <td>{item.id}</td>
              <td>{item.date}</td>
              <td>{item.category}</td>
              <td className={`status ${item.status.toLowerCase()}`}>
                {item.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComplaintHistory; 