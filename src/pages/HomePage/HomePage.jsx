import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div style={{
  maxWidth: '400px',
  margin: '0 auto',    // ← это центрирует по горизонтали
  padding: '20px'
}}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <Link to="/register">Зарегистрироваться</Link>
        <Link to="/login">Авторизироваться</Link>
      </div>
    </div>
  );
};

export default HomePage;
