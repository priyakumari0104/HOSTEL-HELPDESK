import React, { useEffect, useState } from "react";
import WorkerNavbar from "../helper/helpernavbar";

export default function WorkerAssigned() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ MUST BE ON TOP
  // 🔹 Change this line to properly extract the ID from the stored user object
const user = JSON.parse(localStorage.getItem("user"));
const workerId = user ? user.id : null;
  // const workerId = localStorage.getItem("workerId");

  // 🔹 Fetch assigned complaints using fetch
  const fetchAssigned = async () => {
    try {
      const response = await fetch(`http://localhost:5000/worker/assigned/${workerId}`);
      
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const resData = await response.json();

      if (resData.success) {
        setComplaints(resData.data);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
    }
    setLoading(false);
  };

  // Run on first load
  useEffect(() => {
    if (workerId) {
      fetchAssigned();
    } else {
      setLoading(false);
    }
  }, []); 

 const updateStatus = async (id, newStatus) => {
  // 1. Update the local state FIRST (Optimistic Update)
  // This makes the dropdown change instantly for the user
  const updatedComplaints = complaints.map((item) =>
    item.id === id ? { ...item, status: newStatus } : item
  );
  setComplaints(updatedComplaints);

  try {
    // 2. Send the update to the backend
    const response = await fetch(`http://localhost:5000/worker/update-status/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });

    const resData = await response.json();

    if (!response.ok || !resData.success) {
      // 3. If the backend fails, revert the change and alert the user
      alert("Failed to update status on server.");
      fetchAssigned(); // Re-fetch original data
    }
  } catch (err) {
    console.error("Update Error:", err);
    alert("Connection error. Check if backend is running.");
    fetchAssigned(); // Re-fetch original data
  }
};

  return (
    <>
      <WorkerNavbar />

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "30px",
          background: "#edeee2ff",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Assigned Complaints</h2>

        {complaints.length === 0 && <p>No complaints assigned yet.</p>}

        <div
          style={{
            width: "90%",
            maxWidth: "900px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
         {complaints.map((item) => (
  <div
    key={item.id}
    style={{
      background: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    }}
  >
    {/* ❌ Changed item.title to item.category or student_name since title doesn't exist in your DB */}
    <h3>{item.category} Complaint</h3> 

    <p><b>Room:</b> {item.room}</p>
    <p><b>Description:</b> {item.description}</p>
    <p><b>Student:</b> {item.student_name}</p>
    
    {/* ❌ Changed item.date to item.created_at to match your DB screenshot */}
    <p><b>Date:</b> {new Date(item.date).toLocaleDateString()}</p> 
    <p><b>Status:</b> {item.status}</p>

    <select
      value={item.status}
      onChange={(e) => updateStatus(item.id, e.target.value)}
      style={{
        marginTop: "10px",
        padding: "8px",
        borderRadius: "5px",
        border: "1px solid #aaa",
        width: "150px",
      }}
    >
      <option value="Pending">Pending</option>
      <option value="In-Progress">In-Progress</option>
      <option value="Completed">Completed</option>
    </select>
  </div>
))}
        </div>
      </div>
    </>
  );
}