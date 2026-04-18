import React, { useId, useState } from "react";

const Form = ({ onCreateUser }) => {
  const [userName, setUserName] = useState("");
  const [userProfession, setUserProfession] = useState("");
  const [nameError, setNameError] = useState("");
  const [professionError, setProfessionError] = useState("");
  const nameId = useId();
  const professionId = useId();
  function onChangeName(e) {
    setUserName(e.target.value);
  }
  function onChangeProfession(e) {
    setUserProfession(e.target.value);
  }
  function validate() {
    let isValid = true;
    const symbols = /^[a-zA-Z]+$/;
    setNameError("");
    setProfessionError("");

    if (!userName) {
      setNameError("Заполните поле имени");
      isValid = false;
    } else if (!symbols.test(userName)) {
      setNameError("Некорректное имя");
      isValid = false;
    } else if (userName.length < 2 || userName.length > 40) {
      setNameError("Имя 2–40 символов");
      isValid = false;
    }

    if (!userProfession) {
      setProfessionError("Заполните поле профессии");
      isValid = false;
    } else if (!symbols.test(userProfession)) {
      setProfessionError("Некорректная профессия");
      isValid = false;
    } else if (userProfession.length < 5 || userProfession.length > 100) {
      setProfessionError("Профессия 5–100 символов");
      isValid = false;
    }
    return isValid;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const isValid = validate();

    if (!isValid) return;

    onCreateUser({
      id: Date.now(),
      name: userName,
      profession: userProfession,
    });

    setUserName("");
    setUserProfession("");
  }
  return (
    <form className="form" onSubmit={handleSubmit}>
      <span>Добавление пользователя</span>
      <label htmlFor={nameId}>Введите имя: </label>
      <input id={nameId} type="text" value={userName} onChange={onChangeName} />
      <span className="error">{nameError}</span>
      <label htmlFor={professionId}>Введите профессию: </label>
      <input
        id={professionId}
        type="text"
        value={userProfession}
        onChange={onChangeProfession}
      />
      <span className="error">{professionError}</span>
      <button className="form__btn">Добавить</button>
    </form>
  );
};

export default Form;
