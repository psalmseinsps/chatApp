import { useState } from "react";
import { Link } from "react-router-dom";
import { SignupUser } from "../../apiCalls/auth.jsx";

function Signup() {
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const onFormSubmit = async (event) => {
    event.preventDefault();
    let response = null;

    try {
      response = await SignupUser(user);
      if (response.success) {
        alert(response.message);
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
        <h2>Create Account</h2>

        <form onSubmit={onFormSubmit}>
          <div className="form-group">
            <input
              type="text"
              placeholder="First Name"
              value={user.firstName}
              onChange={(e) =>
                setUser({ ...user, firstName: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <input
              type="text"
              placeholder="Last Name"
              value={user.lastName}
              onChange={(e) =>
                setUser({ ...user, lastName: e.target.value })
              }
            />
          </div>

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
            Sign Up
          </button>
        </form>

        <p style={{ marginTop: "14px", textAlign: "center" }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;