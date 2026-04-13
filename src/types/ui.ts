import { ReactNode } from "react";

export interface ButtonProps {
  text: string;
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onClick?: () => void;
}

export interface BadgeProps {
  label: string;
  status?: "success" | "warning" | "info" | "error" | "neutral";
  icon?: ReactNode;
}

export interface CardProps {
  title: string;
  type: "green" | "white" | "black";
  imageUrl?: string;
  footer?: ReactNode;
  children?: ReactNode;
}