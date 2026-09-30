
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password
    ) {
      setMessage("Please fill all fields.");
      return;
    }

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExists = users.some(
      (user) => user.email === form.email
    );

    if (alreadyExists) {
      setMessage("Email already registered.");
      return;
    }

    users.push({
      id: Date.now(),
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    setMessage(
      "Registration successful! Redirecting to login..."
    );

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="auth-page">

      <form
        className="auth-card"
        onSubmit={handleSubmit}
      >

        <h1>Create Account</h1>

        <p className="subtitle">
          Join our blogging community
        </p>

        {message && (
          <div className="message">
            {message}
          </div>
        )}

        <label>Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
        />

        <label>Password</label>

        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
        />

        <label>Role</label>

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="user">
            User
          </option>

          <option value="admin">
            Admin
          </option>
        </select>

        <button type="submit">
          Register
        </button>

        <p className="switch">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </p>

      </form>

      <style>{`

    .auth - page {
    min - height: calc(100vh - 70px);
    background: #f8f9fc;
    display: flex;
    justify - content: center;
    align - items: center;
    padding: 40px 20px;
}

        .auth - card {
    width: 100 %;
    max - width: 450px;
    background: white;
    padding: 40px;
    border - radius: 18px;
    box - shadow: 0 10px 35px rgba(0, 0, 0, 0.08);
}

        .auth - card h1 {
    text - align: center;
    margin - bottom: 8px;
}

        .subtitle {
    text - align: center;
    color: #777;
    margin - bottom: 30px;
}

        .auth - card label {
    display: block;
    margin: 15px 0 7px;
    font - weight: 600;
}

        .auth - card input,
        .auth - card select {
    width: 100 %;
    padding: 13px;
    border: 1px solid #ddd;
    border - radius: 8px;
    outline: none;
    box - sizing: border - box;
}

        .auth - card input: focus,
        .auth - card select:focus {
    border - color: #6c63ff;
}

        .auth - card button {
    width: 100 %;
    margin - top: 25px;
    padding: 14px;
    border: none;
    border - radius: 8px;
    background: #6c63ff;
    color: white;
    font - size: 16px;
    cursor: pointer;
}

        .auth - card button:hover {
    opacity: 0.9;
}

        .message {
    background: #f1f0ff;
    color: #554dcc;
    padding: 12px;
    border - radius: 7px;
    margin - bottom: 15px;
    text - align: center;
}

        .switch {
    text- align: center;
margin - top: 20px;
color: #666;
        }

        .switch a {
          color: #6c63ff;
font - weight: 600;
text - decoration: none;
        }

@media(max - width: 500px) {
          .auth - card {
        padding: 25px;
    }
}

`}</style>

    </div>
  );
}

export default Register;
