import CheckTrue from "../icon/CheckTrue";
import CheckFalse from "../icon/CheckFalse";
import CheckDisabled from "../icon/CheckDisabled";

interface IProps {
  label: string;
  isChecked: boolean;
  onChange?: () => void;
  disabled?: boolean;
}

export default function Checkbox({
  label,
  isChecked = true,
  disabled = false,
  onChange = () => {
    console.log("click checkbox");
  },
}: IProps) {
  const renderCheckIcon = () => {
    if (disabled) return <CheckDisabled />;
    return <>{isChecked ? <CheckTrue /> : <CheckFalse />}</>;
  };

  return (
    <label>
      <input
        type="checkbox"
        onChange={onChange}
        checked={isChecked}
        disabled={disabled}
        aria-label={label}
        aria-checked={isChecked}
        aria-disabled={disabled}
        className="sr-only"
      />
      {renderCheckIcon()}
    </label>
  );
}
