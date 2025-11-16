interface IProps {
  className?: string;
  stroke?: string;
  width?: number;
  height?: number;
}
export default function Arrow({
  className,
  stroke = "#999FAB",
  width = 7,
  height = 12,
}: IProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 7 12"
      fill="none"
      className={className}
    >
      <path
        d="M1.7998 2.09961L5.68889 5.9887L1.7998 9.87778"
        stroke={stroke}
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
