import { ButtonProps } from "../../types/ui";
import "./button.css";

const Button = ({
  text,
  variant = "primary",
  size = "md",
  disabled,
  loading,
  leftIcon,
  rightIcon,
  onClick,
}: ButtonProps) => {
  return (
    <button
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {leftIcon && <span className="icon-left">{leftIcon}</span>}
      {loading ? "Cargando..." : text}
      {rightIcon && <span className="icon-right">{rightIcon}</span>}
    </button>
  );
};

export default Button;