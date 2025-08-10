import React from "react";
import "./Button.css";

type ButtonProps = {
  text: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost"; // 3 styles
};

const Button: React.FC<ButtonProps> = ({ text, onClick, variant = "primary" }) => {
  return (
    <button className={`custom-btn ${variant}`} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
