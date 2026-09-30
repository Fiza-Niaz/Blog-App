
import { Link, Navigate } from "react-router-dom";

function Profile() {
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  if (!currentUser) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="profile-page">

      <div className="profile-card">

        <div className="avatar">
          {currentUser.name
            .charAt(0)
            .toUpperCase()}
        </div>

        <h1>{currentUser.name}</h1>

        <p>{currentUser.email}</p>

        <span className="role">
          {currentUser.role}
        </span>

        <div className="profile-links">
          <Link to="/create-blog">
            Create Blog
          </Link>

          {currentUser.role === "admin" && (
            <Link to="/dashboard">
              Dashboard
            </Link>
          )}
        </div>

      </div>

      <style>{`

    .profile-page {
    min-height: calc(100vh - 70px);
    background: #f8f9fc;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 30px;
}

      .profile-card {
    width: 100%;
    max-width: 450px;
    background: white;
    text-align: center;
    padding: 45px;
    border-radius: 18px;
    box-shadow: 0 10px 35px rgba(0, 0, 0, 0.08);
}

        .avatar {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background: #6c63ff;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 35px;
    font-weight: 700;
    margin: auto;
}

      .profile-card p {
    color: #777;
}

        .role {
    display: inline-block;
    background: #f1f0ff;
    color: #6c63ff;
    padding: 7px 18px;
    border-radius: 20px;
    text-transform: capitalize;
}

      .profile-links {
    margin-top: 30px;
    display: flex;
    justify-content: center;
    gap: 10px;
    flex-wrap: wrap;
}

      .profile-links a {
    background: #6c63ff;
    color: white;
    padding: 11px 18px;
    border-radius: 7px;
    text-decoration: none;
}

`}</style>

    </div>
  );
}

export default Profile;

