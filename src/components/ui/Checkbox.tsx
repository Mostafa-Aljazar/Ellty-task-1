import { Check } from "lucide-react";

interface CheckboxProps {
  variant?:
    | "default"
    | "outlined"
    | "focused"
    | "checked"
    | "checkedHover"
    | "checkedActive"
    | "checkedFocused"
    | "checkedDisabled";
  label?: string;
  disabled?: boolean;
  checked?: boolean;
  onChange?: () => void;
  className?: string;
}

export default function Checkbox({
  variant = "default",
  label,
  disabled = false,
  checked = false,
  onChange,
  className = "",
}: CheckboxProps) {
  const getCheckboxStyles = () => {
    if (!checked) return "bg-white border border-[#BDBDBD]";

    switch (variant) {
      case "checked":
        return "bg-[#5087F8] border-0";
      case "checkedHover":
        return "bg-[#2469F6] border-0";
      case "checkedActive":
        return "bg-[#5087F8] border-0";
      case "checkedFocused":
        return "bg-[#2469F6] border border-[#BDBDBD] outline outline-4 outline-[#2469F64D]";
      case "checkedDisabled":
        return "bg-[#5087F8] border-0 opacity-50";
      default:
        return "bg-[#5087F8] border-0";
    }
  };

  const getCheckmarkColor = () => {
    if (variant === "outlined") return "#E3E3E3";
    if (variant === "focused") return "#878787";
    return "#FFFFFF";
  };

  const handleToggle = () => {
    if (!disabled && onChange) onChange();
  };

  return (
    <div
      className={`flex items-center justify-between w-[370px] h-[42px] bg-white px-[22px] pr-[15px] py-2 ${className}`}
    >
      <label
        className="flex flex-1 justify-between items-center cursor-pointer"
        onClick={handleToggle}
      >
        <span className="font-normal text-[#1F2128] text-[14px] leading-[130%] tracking-[0]">
          {label}
        </span>

        <div
          className={`w-[23px] h-[23px] rounded-md flex items-center justify-center transition-none ${
            disabled ? "cursor-not-allowed" : "cursor-pointer"
          } ${getCheckboxStyles()}`}
        >
          {checked && (
            <Check
              size={20}
              strokeWidth={2}
              style={{
                color: getCheckmarkColor(),
                width: "17px",
                height: "15px",
              }}
            />
          )}
        </div>
      </label>
    </div>
  );
}
