// src/pages/login/index.js
import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (formData) => {
    const data = Object.fromEntries(formData);
    const nextUser = { ...user, ...data };

    setUser(nextUser);
    setSubmitted(true);
    console.log("Login Credentials:", nextUser);
  };

  return (
    <div className="container-page">
      <div className="card">
        <h2>Login to Account</h2>

        <form action={handleSubmit} method="post">
          <div className="form-group">
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              defaultValue={user.email}
            />
          </div>

          <div className="form-group">
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              defaultValue={user.password}
            />
          </div>

          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>

        {submitted && (
          <p style={{ marginTop: "10px", textAlign: "center" }}>
            Submitted credentials for {user.email}.
          </p>
        )}

        <p style={{ marginTop: "14px", textAlign:"center" }}>
          Don&apos;t have an account? <Link to="/signup">Sign up here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;