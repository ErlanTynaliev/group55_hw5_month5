import React from "react";
import "./style.css";

const Registration = () => {
  return (
    <div className="registration">
      <form className="main_form">
        <label htmlFor="name">Имя (name):</label>
        <input
          className="registration_input"
          type="text"
          id="name"
          name="name"
          required
        />

        <label htmlFor="email">Email (email):</label>
        <input
          className="registration_input"
          type="email"
          id="email"
          name="email"
          required
        />

        <label htmlFor="password">Пароль (password):</label>
        <input
          className="registration_input"
          type="password"
          id="password"
          name="password"
          required
        />

        <label htmlFor="confirmPassword">Подтверждение пароля:</label>
        <input
          className="registration_input"
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          required
        />

        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  );
};

export default Registration;
