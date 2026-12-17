import React from "react";

const AllUser = ({ users }) => {
  return (
    <div>
      <h2>All Users</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {users.map((user, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "5px",
              minWidth: "200px",
            }}
          >
            <h3>{user.username}</h3>
            <p>Email: {user.email}</p>
            <p>Password: {user.password}</p>
            <button >Edit</button>
            <hr />
            <button type="submit">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllUser;
