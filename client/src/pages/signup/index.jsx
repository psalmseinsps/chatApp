import { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (formData) => {
    const data = Object.fromEntries(formData);
    const nextUser = { ...user, ...data };

    setUser(nextUser);
    setSubmitted(true);
    console.log("Signup User Data:", nextUser);
  };

  return (
    <div className="container-page">
      <div className="card">
        <h2>Create Account</h2>

        <form action={handleSubmit} method="post">
          <div className="form-group">
            <input
              id="firstname"
              type="text"
              placeholder="First Name"
              name="firstName"
              defaultValue={user.firstName}
            />
          </div>

          <div className="form-group">
            <input
              id="lastname"
              type="text"
              placeholder="Last Name"
              name="lastName"
              defaultValue={user.lastName}
            />
          </div>

          <div className="form-group">
            <input
              id="email"
              type="email"
              placeholder="Email"
              name="email"
              defaultValue={user.email}
            />
          </div>

          <div className="form-group">
            <input
              id="password"
              type="password"
              placeholder="Password"
              name="password"
              defaultValue={user.password}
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