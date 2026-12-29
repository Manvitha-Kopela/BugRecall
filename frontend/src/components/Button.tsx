import React, { type ButtonHTMLAttributes } from "react";
import LoadingSpinner from "./LoadingSpinner";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
  loading?: boolean;
  icon?: React.ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  className = "",
  disabled,
  style,
  ...props
}: ButtonProps) {
  const variantClass = `btn-${variant}`;
  const sizeStyles: React.CSSProperties =
    size === "sm"
      ? { padding: "5px 10px", fontSize: "12px", gap: "5px" }
      : { padding: "8px 14px", fontSize: "13px", gap: "7px" };

  return (
    <button
      className={`btn ${variantClass} ${className}`}
      disabled={disabled || loading}
      style={{ ...sizeStyles, ...style }}
      {...props}
    >
      {loading ? (
        <LoadingSpinner
          size={size === "sm" ? 12 : 14}
          color={variant === "primary" ? "#0F1115" : "var(--accent)"}
        />
      ) : (
        icon
      )}
      <span>{children}</span>
    </button>
  );
}
