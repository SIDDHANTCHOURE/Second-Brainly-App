type EyeIconProps = {
  visible: boolean;
};

function EyeIcon({ visible }: EyeIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {visible ? (
        <>
          <path d="M2.062 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.938 7c-1.67 4.057-5.461 7-9.938 7s-8.268-2.943-9.938-7Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="m15 18-.722-3.25" />
          <path d="M2 8a10.645 10.645 0 0 0 20 0" />
          <path d="m20 15-1.726-2.05" />
          <path d="m4 15 1.726-2.05" />
          <path d="m9 18 .722-3.25" />
        </>
      )}
    </svg>
  );
}

export default EyeIcon;