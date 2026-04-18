import React from "react";

const Sort = ({ sortField, onSortChange, onSort }) => {
  return (
    <div className="sort">
      <p>Сортировка:</p>

      <select value={sortField} onChange={(e) => onSortChange(e.target.value)}>
        <option value="">Без сортировки</option>
        <option value="name">Имя</option>
        <option value="profession">Профессия</option>
      </select>

      <button onClick={onSort}>Сортировать</button>
    </div>
  );
};

export default Sort;
