import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getUsers } from "../services/api";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then(data => setUsers(data));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="main-content container">
        <h2>Users</h2>
        <div className="users-list">
          {users.map(u => (
            <div key={u.id} className="user-card">
              <p><strong>{u.name}</strong></p>
              <p>{u.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Users;