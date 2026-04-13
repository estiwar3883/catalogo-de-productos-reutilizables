import { BadgeProps } from "../../types/ui";
import "./Badge.css";

const Badge = ({ label, status = "neutral", icon }: BadgeProps) => {
  return (
    <span className={`badge badge-${status}`}>
      {icon && <span className="badge-icon">{icon}</span>}
      {label}
    </span>
  );
};

export default Badge;