// src/pages/login/index.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { LoginUser } from "../../apiCalls/auth.jsx";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const onFormSubmit = async (event) => {
    event.preventDefault();
    let response = null;

    try {
      response = await LoginUser(user);
      if (response.success) {
        alert(response.message);
        localStorage.setItem("token", response.token);
        window.location.href = "/";
      } else {
        alert(response.message);
      }
    } catch (error) {
      alert(response?.message || error.message);
    }
  };

  return (
    <div className="container-page">
      <div className="card">
        <h2>Login to Account</h2>

        <form onSubmit={onFormSubmit}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={user.email}
              onChange={(e) =>
                setUser({ ...user, email: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={user.password}
              onChange={(e) =>
                setUser({ ...user, password: e.target.value })
              }
            />
          </div>

          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>

        <p style={{ marginTop: "14px", textAlign: "center" }}>
          Don&apos;t have an account? <Link to="/signup">Sign up here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;