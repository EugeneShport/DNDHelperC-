import React from "react";
const Button = (props) => {
  const { type, onClick, disabled, children } = props;
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1
      }}>
      {children}
    </button>
  );
};
export default Button;
