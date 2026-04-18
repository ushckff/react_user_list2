import React from "react";

const User = ({ user }) => {
  return (
    <div className="user">
      <h3>Имя - {user.name}</h3>
      <p>Профессия - {user.profession}</p>
    </div>
  );
};

export default User;
