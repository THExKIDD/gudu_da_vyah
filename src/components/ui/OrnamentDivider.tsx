export function OrnamentDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 py-2 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A24B]/80" />
      <svg
        width="28"
        height="18"
        viewBox="0 0 28 18"
        fill="none"
        className="text-[#E8CF8F] shrink-0"
      >
        <path
          d="M14 1L17.5 6.5L24 9L17.5 11.5L14 17L10.5 11.5L4 9L10.5 6.5L14 1Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="rgba(201, 162, 75, 0.22)"
        />
        <circle cx="14" cy="9" r="2" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A24B]/80" />
    </div>
  );
}
