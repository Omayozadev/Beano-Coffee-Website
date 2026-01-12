import { useState } from "react";

function Signup({ onClose, onSwitchToLogin }) {
  // -------------------------
  // State hooks for form fields
  // -------------------------
  // useState allows React to track the input values dynamically
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // -------------------------
  // Form submit handler
  // -------------------------
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload on form submit

    // -------------------------
    // Simple frontend validation
    // -------------------------
    // Check if password and confirm password match
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return; // stop submission if passwords don't match
    }

    try {
      // -------------------------
      // Fetch API call to backend
      // -------------------------
      // This sends a POST request to your backend running on port 5000
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST", // backend expects POST
        headers: { "Content-Type": "application/json" }, // sending JSON
        body: JSON.stringify({ firstname, lastname, email, password }), // backend expects these fields
      });

      // -------------------------
      // Parse backend response
      // -------------------------
      const data = await res.json();
      console.log(data); // log response for debugging

      // -------------------------
      // Handle backend response
      // -------------------------
      if (data.code === "success") {
        alert("Signup successful!"); // Inform user
        onClose(); // Close the modal
      } else {
        alert(data.message); // Show error message from backend
      }
    } catch (err) {
      // -------------------------
      // Catch network or unexpected errors
      // -------------------------
      console.error("Signup error:", err);
      alert("Failed to signup. Check console.");
    }
  };

  return (
    <div className="auth-page">
      {/* Overlay click closes modal */}
      <div className="auth-overlay" onClick={onClose}></div>

      <div className="auth-modal">
        <button onClick={onClose} className="close-btn">X</button>
        <h2>Create Account</h2>

        {/* Social login buttons omitted for brevity */}

        <div className="divider"><span>OR</span></div>

        {/* -------------------------
            Form element with onSubmit
            -------------------------
            Important: onSubmit now calls handleSubmit
        */}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            {/* Controlled inputs */}
            {/* Each input value is tied to state and updates onChange */}
            <input
              type="text"
              placeholder="First Name"
              value={firstname} // Controlled input
              onChange={(e) => setFirstname(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
              required
            />
          </div>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Re-type Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          {/* Submit button triggers onSubmit */}
          <button type="submit" className="auth-submit-btn">
            Create account
          </button>
        </form>

        {/* Switch to login */}
        <p className="auth-switch">
          Already have an account? 
          <button onClick={onSwitchToLogin} className="switch-link">Sign in</button>
        </p>
      </div>
    </div>
  );
}

export default Signup;

