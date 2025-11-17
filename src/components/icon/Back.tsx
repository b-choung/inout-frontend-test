interface IProps {
  className?: string;
  fill?: string;
  width?: number;
  height?: number;
}
export default function Back({
  className,
  fill = "#fff",
  width = 24,
  height = 24,
}: IProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 23 16"
      fill="none"
      className={className}
      style={{
        filter:
          fill === "#fff"
            ? "drop-shadow(0 1px 11px rgba(0,0,0,0.56))"
            : undefined,
      }}
    >
      <path
        d="M7.32031 0.249023C7.65227 -0.0828118 8.19055 -0.0828854 8.52246 0.249023C8.85416 0.580949 8.85423 1.11929 8.52246 1.45117L2.90137 7.07129H21.8496C22.319 7.07129 22.7001 7.45157 22.7002 7.9209C22.7002 8.39034 22.3191 8.77148 21.8496 8.77148H2.90234L8.52246 14.3906C8.85428 14.7224 8.85403 15.2608 8.52246 15.5928C8.19052 15.9247 7.65226 15.9247 7.32031 15.5928L0.249023 8.52246C-0.0828853 8.19055 -0.0828117 7.65227 0.249023 7.32031L7.32031 0.249023Z"
        style={{ fill, transition: "fill 0.3s ease" }}
      />
    </svg>
  );
}
