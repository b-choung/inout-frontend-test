import React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  width?: number;
  height?: number;
}

export default function Button({
  children,
  className,
  variant = "primary",
  width = 172,
  height = 54,
  disabled = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "rounded-[120px] cursor-pointer focus:outline-none disabled:bg-[#EFF0F2] disabled:text-[#999FAB] disabled:cursor-not-allowed";

  const variantStyles = {
    primary: "bg-black text-white",
    secondary: "bg-[#EAECEE] text-[#8D949F]",
  };

  return (
    <button
      className={clsx(baseStyles, variantStyles[variant], className)}
      style={{ width, height }}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
