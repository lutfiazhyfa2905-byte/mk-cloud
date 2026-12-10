import { useEffect, useState } from "react";
import api from "../services/api";
import ServerForm from "../components/ServerForm";
import ServerTable from "../components/ServerTable";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get("/tasks")
      .then((res) => setTasks(res.data))
      .catch(() => {});
  }, []);

  const total = tasks.length;
  const selesai = tasks.filter((t) => t.completed).length;
  const belum = tasks.filter((t) => !t.completed).length;

  const cardStyle = { background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 0 5px #ddd", flex: 1, textAlign: "center" };

  return (
    <div>
      <h1>Dashboard</h1>
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <div style={cardStyle}><h3>Total Task</h3><h2>{total}</h2></div>
        <div style={cardStyle}><h3>Selesai</h3><h2>{selesai}</h2></div>
        <div style={cardStyle}><h3>Belum Selesai</h3><h2>{belum}</h2></div>
      </div>
      <ServerForm />
      <ServerTable />
    </div>
  );
}

export default Dashboard;
