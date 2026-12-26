export function WSMark({
  className = "",
  width = 168,
  height = 88,
}: {
  className?: string;
  width?: number;
  height?: number;
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="-3 -2 6 4"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="scale(1 -1)">
        <path d="M-2.9 1.4H-2.22L-1.8-.35-1.22 1.4H-.65L-.08-.35.34 1.4H2.8V.75H1.29V.36L2.8-.29V-1.4H.45V-.75H2.15V-.36L.65.29.26-1.4H-.38L-.94.3-1.51-1.4H-2.15Z" />
      </g>
    </svg>
  );
}
