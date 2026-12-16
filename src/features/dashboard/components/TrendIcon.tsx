export function TrendIcon({ down }: { down: boolean }) {
  return (
    <svg
      viewBox="0 0 18 10"
      className={`h-2.5 w-4.5 ${down ? 'rotate-180 text-down' : 'text-up'}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 8.5C3 5 5 4 7.5 5.5s4.5 2 8.8-3.8" />
      <path d="M12.800 1.4l3.6.200-.2 3.600" />
    </svg>
  )
}
