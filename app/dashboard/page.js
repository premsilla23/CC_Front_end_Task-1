import TelemetryDashboard from "./TelemetryDashboard";

import "./page.css";
export default function DashboardPage() {
  return (
    <main className="dashboard-page">
      <header className="dash-header">
        <div className="header-left">
          <div className="live-indicator">
            <span className="live-dot" />
            <span className="live-label">LIVE</span>
          </div>
          <h1 className="dash-title">ISS Telemetry Log</h1>
        </div>
        <div className="header-right">
          <span className="header-sub">International Space Station</span>
        </div>
      </header>

      <TelemetryDashboard />

      
    </main>
  );
}
