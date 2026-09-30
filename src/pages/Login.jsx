
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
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

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (item) =>
        item.email === form.email &&
        item.password === form.password &&
        item.role === form.role
    );

    if (!user) {
      setMessage(
        "Invalid email, password or role."
      );
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    if (user.role === "admin") {
      navigate("/dashboard");
    } else {
      navigate("/");
    }

    window.location.reload();
  };

  return (
    <div className="auth-page">

      <form
        className="auth-card"
        onSubmit={handleSubmit}
      >

        <h1>Welcome Back</h1>

        <p className="subtitle">
          Login to your account
        </p>

        {message && (
          <div className="error">
            {message}
          </div>
        )}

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
          Login
        </button>

        <p className="switch">
          Don't have an account?{" "}
          <Link to="/register">
            Register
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

        .error {
    background: #ffecec;
    color: #d33;
    padding: 12px;
    border - radius: 7px;
    text - align: center;
}

        .switch {
    text- align: center;
color: #666;
margin - top: 20px;
        }

        .switch a {
          color: #6c63ff;
font - weight: 600;
text - decoration: none;
        }

`}</style>

    </div>
  );
}

export default Login;

