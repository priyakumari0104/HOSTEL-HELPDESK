import React from "react";
// Ensure this path matches where your navbar file is located
import WorkerNavbar from "./helpernavbar"; 

export default function WorkerDashboard() {
  // Use "workerName" as saved during login
  const name = localStorage.getItem("workerName") || "Worker";

  return (
    <>
      <WorkerNavbar />

      <div
        style={{
          height: "100vh",
          backgroundImage:
            "url('https://th.bing.com/th/id/R.397e308e3293b4bf741516977a056092?rik=%2bdtq8vwQEpEiAA&riu=http%3a%2f%2fi.huffpost.com%2fgen%2f1258853%2fimages%2fo-CANADA-TEMPORARY-WORKERS-facebook.jpg&ehk=2%2fsbfNlBhUOeUGrGc%2fvH5no2n7QDY7wcgydXuetulz4%3d&risl=&pid=ImgRaw&r=0')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
        }}
      >
        {/* Blur + dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backdropFilter: "blur(4px)",
            background: "rgba(10, 0, 0, 0.4)",
          }}
        ></div>

        {/* Center content */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            color: "white",
            textAlign: "center",
            width: "70%",
            padding: "30px",
          }}
        >
          <h2>Welcome, {name} 👋</h2>
          <p>This is your worker dashboard.</p>

          <table
            style={{
              width: "100%",
              marginTop: "30px",
              borderCollapse: "collapse",
              fontSize: "18px",
            }}
          >
            <tbody>
              <tr>
                <td style={{ border: "3px solid #fff", padding: "12px", width: "50%" }}>
                  Assigned Complaints
                </td>
                <td style={{ border: "3px solid #fff", padding: "12px", width: "50%" }}>
                  View Assigned
                </td>
              </tr>
              <tr>
                <td style={{ border: "3px solid #fff", padding: "12px" }}>
                  Completed Complaints
                </td>
                <td style={{ border: "3px solid #fff", padding: "12px" }}>0</td>
              </tr>
              <tr>
                <td style={{ border: "3px solid #fff", padding: "12px" }}>
                  Pending Tasks
                </td>
                <td style={{ border: "3px solid #fff", padding: "12px" }}>6</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
// ❌ REMOVED: export default WorkerDashboard; (Only one allowed!)