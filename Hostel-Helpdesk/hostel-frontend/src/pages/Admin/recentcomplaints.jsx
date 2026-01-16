import React, { useEffect, useState } from "react";
import "./admin.css";

const RecentComplaints = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/complaints/recent");
        const result = await response.json();

        // ✅ IMPORTANT: Since your API returns { success: true, data: [...] }
        // We must use result.data
        if (result.success && Array.isArray(result.data)) {
          setComplaints(result.data);
        } else if (Array.isArray(result)) {
          // Fallback if the API ever returns a raw array
          setComplaints(result);
        }
      } catch (err) {
        console.error("Failed to fetch recent complaints:", err);
      }
    };

    fetchRecent();
  }, []);

  return (
    <div className="table-box">
      <h3>Recent Complaints</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th> {/* Changed back to ID to match your API data */}
            <th>Student</th>
            <th>Issue</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {complaints.length > 0 ? (
            complaints.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td> 
                <td>{c.student_name}</td> 
                <td>{c.category}</td> 
                <td className={
                  c.status === "Resolved" ? "success" : 
                  c.status === "In Progress" ? "warning" : "pending"
                }>
                  {c.status}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>No recent complaints found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RecentComplaints;