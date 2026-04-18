import React, { useState } from "react";
import UserList from "./UserList";
import Form from "./Form";
import USERS from "./USERS";
import Filter from "./Filter";
import Sort from "./Sort";

const App = () => {
  const [users, setUsers] = useState(USERS);
  const [selected, setSelected] = useState("");
  const [sortField, setSortField] = useState("");
  const filteredUsers =
    selected && selected !== "Показать всех"
      ? users.filter((user) => user.profession === selected)
      : users;
  function onCreateUsers(newUser) {
    setUsers((users) => [...users, newUser]);
  }
  function filterChange(value) {
    setSelected(value);
  }
  function handleSort() {
    setUsers(
      [...filteredUsers].sort((a, b) =>
        a[sortField].localeCompare(b[sortField]),
      ),
    );
  }
  function handleSortChange(value) {
    setSortField(value);
  }
  return (
    <div className="app">
      <UserList users={filteredUsers} />
      <div className="side-panel">
        <Form onCreateUser={onCreateUsers} />
        <Filter users={users} selected={selected} filterChange={filterChange} />
        <Sort
          sortField={sortField}
          onSortChange={handleSortChange}
          onSort={handleSort}
        />
      </div>
    </div>
  );
};

export default App;
