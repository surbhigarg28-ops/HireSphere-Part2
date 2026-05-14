import { useState } from "react";
import Navbar from "../components/Navbar";
import { registerUser } from "../services/api";

function CreateUser() {

  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {

      const response = await registerUser(user);

      console.log(response);

      alert("User Created Successfully");

      setUser({
        id: "",
        name: "",
        email: "",
        password: "",
        role: ""
      });

    } catch (error) {

      console.error(error);

      alert("Error Creating User");

    }
  };

  return (
    <div>
      <Navbar />
      <div className="main-content create-job-container">
        <h2>Create User</h2>
        <div className="create-job-form">
          <input
            type="text"
            name="id"
            placeholder="ID"
            value={user.id}
            onChange={handleChange}
          />
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={user.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
          />
          <input
            type="text"
            name="role"
            placeholder="Role"
            value={user.role}
            onChange={handleChange}
          />
          <button className="post-btn" onClick={handleSubmit}>
            Create User
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateUser;