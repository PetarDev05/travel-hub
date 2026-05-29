import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plane } from "lucide-react";

export default function Reset() {
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    navigate("/");
  };

  return (
    <div className="reset-page">
      <div className="reset-card">
        <div className="reset-icon">
          <Plane size={18} color="white" />
        </div>

        <h1 className="reset-title">Reset your password</h1>
        <p className="reset-subtitle">Please enter your new password</p>

        <form onSubmit={handleSubmit} className="reset-form">
          <div className="reset-field">
            <label htmlFor="newPassword">New Password</label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="reset-field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p className="reset-error">{error}</p>}

          <button type="submit" className="reset-button">
            Save password
          </button>
        </form>
      </div>
    </div>
  );
}