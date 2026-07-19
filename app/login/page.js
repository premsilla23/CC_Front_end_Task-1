import LoginForm from "./LoginForm";
import "./page.css";
export default function LoginPage() {
  return (
    <main className="login-page">
      <div className="login-center">
        <div className="login-card">
          <div className="login-card-header">
            <span className="logo-icon">🛸</span>
            <h1>ISS Telemetry</h1>
            <p>Sign in to view the live tracking dashboard</p>
          </div>

          <LoginForm />
        </div>

        <p className="login-note">Any username and password will work</p>
      </div>
    </main>
  );
}
