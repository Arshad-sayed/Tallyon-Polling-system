type MascotProps = {
  className?: string;
};

function PurpleMascot({ className }: MascotProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="26 80 124 124"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g aria-hidden="true">
        <circle cx="88" cy="142" r="58" fill="#A78BFA" />
        <circle cx="68" cy="122" r="5" fill="white" />
        <circle cx="108" cy="122" r="5" fill="white" />
        <circle cx="69" cy="123" r="2.2" fill="#1C1C1E" />
        <circle cx="109" cy="123" r="2.2" fill="#1C1C1E" />
        <path
          d="M76 138 Q88 144 100 138"
          stroke="white"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default PurpleMascot;
