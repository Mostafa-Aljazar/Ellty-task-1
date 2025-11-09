interface ButtonProps {
  variant?: "default" | "ghost";
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

export default function Button({
  variant = "default",
  children,
  className = "",
  disabled = false,
  type = "button",
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        ${
          variant === "ghost"
            ? "text-primary bg-transparent hover:bg-primary/10"
            : "bg-[#FFCE22] text-[#1F2128] hover:bg-[#FFD84D]"
        }
        font-normal
        text-sm
        rounded-sm
        px-10 py-0
        w-[340px] h-10
        transition-none
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      style={{ gap: "10px" }}
    >
      {children}
    </button>
  );
}
