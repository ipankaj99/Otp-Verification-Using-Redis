import React, { useState } from "react";
import axios from "axios";

const styles = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
  },
  card: {
    backgroundColor: "#ffffff",
    border: "1px solid #e5e5e5",
    borderRadius: "12px",
    padding: "2rem 2.5rem",
    width: "100%",
    maxWidth: "380px",
    boxSizing: "border-box",
  },
  heading: {
    fontSize: "18px",
    fontWeight: "500",
    margin: "0 0 4px",
    color: "#111",
  },
  subtext: {
    fontSize: "13px",
    color: "#888",
    margin: "0 0 1.5rem",
  },
  label: {
    display: "block",
    fontSize: "13px",
    color: "#666",
    marginBottom: "6px",
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "0 12px",
    height: "38px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    backgroundColor: "#fff",
    color: "#111",
    outline: "none",
    marginBottom: "1rem",
  },
  otpInput: {
    width: "100%",
    boxSizing: "border-box",
    padding: "0 12px",
    height: "38px",
    fontSize: "20px",
    letterSpacing: "6px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    backgroundColor: "#fff",
    color: "#111",
    outline: "none",
    marginBottom: "1rem",
  },
  primaryButton: {
    width: "100%",
    height: "38px",
    fontSize: "14px",
    fontWeight: "500",
    borderRadius: "8px",
    border: "1px solid #ccc",
    backgroundColor: "#111",
    color: "#fff",
    cursor: "pointer",
  },
  secondaryButton: {
    width: "100%",
    height: "36px",
    marginTop: "8px",
    fontSize: "13px",
    borderRadius: "8px",
    border: "1px solid #e5e5e5",
    backgroundColor: "transparent",
    color: "#888",
    cursor: "pointer",
  },
  successBanner: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 12px",
    backgroundColor: "#eaf3de",
    border: "1px solid #c0dd97",
    borderRadius: "8px",
    marginBottom: "1rem",
    fontSize: "13px",
    color: "#3b6d11",
  },
};

function App() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("email"); // "email" | "otp" | "success"
  const [error, setError] = useState("");

  const sendOtp = async () => {
    setError("");
    try {
      const result = await axios.post("http://localhost:5000/api/send-otp", { email });
      if (result.status === 200) setStep("otp");
    } catch (err) {
      setError("Failed to send OTP. Please try again.");
    }
  };

  const verifyOtp = async () => {
    setError("");
    try {
      const result = await axios.post("http://localhost:5000/api/verify-otp", { email, otp });
      if (result.status === 200) setStep("success");
    } catch (err) {
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Email verification</h2>
        <p style={styles.subtext}>Enter your email to receive a one-time password</p>

        {step === "email" && (
          <>
            <label style={styles.label}>Email address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
            <button onClick={sendOtp} style={styles.primaryButton}>Send OTP</button>
          </>
        )}

        {step === "otp" && (
          <>
            <div style={styles.successBanner}>OTP sent! Check your inbox.</div>
            <label style={styles.label}>Enter OTP</label>
            <input
              type="number"
              placeholder="6-digit code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={styles.otpInput}
            />
            <button onClick={verifyOtp} style={styles.primaryButton}>Verify OTP</button>
            <button onClick={() => setStep("email")} style={styles.secondaryButton}>
              Use a different email
            </button>
          </>
        )}

        {step === "success" && (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <p style={{ fontSize: "15px", fontWeight: "500", color: "#111" }}>Verified!</p>
            <p style={{ fontSize: "13px", color: "#888" }}>Your email has been confirmed.</p>
          </div>
        )}

        {error && (
          <p style={{ fontSize: "13px", color: "#a32d2d", marginTop: "8px" }}>{error}</p>
        )}
      </div>
    </div>
  );
}

export default App;