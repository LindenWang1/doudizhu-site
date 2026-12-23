/** The back of a card: indigo resist-print framed in paper, with a brushed 地 at its heart. */
export function CardBack({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`card-back block rounded-card p-[5px] shadow-card ${className}`}>
      <span className="card-back-print @container relative flex size-full items-center justify-center rounded-chip">
        <span className="flex aspect-square w-[52%] items-center justify-center rounded-full bg-card-face font-brush text-[30cqw] leading-none text-card-ink">
          地
        </span>
      </span>
    </span>
  );
}
