function PollsEmptyState() {
  return (
    <section
      aria-label="Polls"
      className="flex flex-col items-center justify-center gap-3 py-10 text-center sm:py-12"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-12 text-muted-foreground"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M16 4.038V4c0-.465 0-.697-.051-.888-.139-.517-.543-.921-1.06-1.06C14.697 2 14.464 2 14 2h-4c-.465 0-.697 0-.888.051-.517.139-.921.543-1.06 1.06C8 3.304 8 3.536 8 4v.038m8 0c0 .44-.001.665-.051.85-.139.517-.543.921-1.06 1.06C14.697 6 14.464 6 14 6h-4c-.465 0-.697 0-.888-.051-.517-.139-.921-.543-1.06-1.06C8.001 4.702 8 4.477 8 4.038m8 0c.784.047 1.34.155 1.816.397.753.383 1.365.995 1.748 1.748C20 7.04 20 8.16 20 10.4v5.2c0 2.24 0 3.36-.436 4.216-.383.753-.995 1.365-1.748 1.748C16.96 22 15.84 22 13.6 22h-3.2c-2.24 0-3.36 0-4.216-.436-.753-.383-1.365-.995-1.748-1.748C4 18.96 4 17.84 4 15.6v-5.2c0-2.24 0-3.36.436-4.216.383-.753.995-1.365 1.748-1.748.475-.242 1.032-.35 1.816-.398m1 9.628 2.341 2.339c1.127-1.969 2.685-3.656 4.558-4.936"
        />
      </svg>
      <p className="text-sm font-medium text-muted-foreground">No polls yet</p>
    </section>
  );
}

export default PollsEmptyState;
