import React from "react";

const Filter = ({ users, selected, filterChange }) => {
  const professions = [
    "Показать всех",
    ...new Set(users.map((u) => u.profession)),
  ];
  return (
    <div>
      <p>Выберите профессию для фильтрации: </p>
      <select value={selected} onChange={(e) => filterChange(e.target.value)}>
        {professions.map((prof) => (
          <option value={prof} key={prof}>
            {prof}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
