interface LogoProps {
  /** Alto en píxeles. El símbolo mide 7 de ancho por 10 de alto. */
  size?: number;
  className?: string;
}

// Símbolo v8, aprobado por Isaac el 24 dic 2026. No redibujar ni recortar.
// Toma el color del texto que lo contiene.
export default function Logo({ size = 48, className = "" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 700 1000"
      width={size * 0.7}
      height={size}
      className={`shrink-0 ${className}`}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform="translate(-150 75)">
        <path d="M274 314 C307 276 341 248 379 228 C575 125 811 252 807 533 C804 737 668 916 477 905 C305 895 177 731 193 533 C201 428 244 327 322 272 C349 253 377 241 424 233 C378 246 350 260 328 280 C253 348 226 450 229 559 C227 740 338 876 485 882 C653 889 783 728 788 538 C794 315 607 171 406 232 C355 247 317 271 274 314Z" />
        <path transform="scale(1 0.962)" d="M642 -54 C646 145 459 199 420 414 C409 476 442 495 468 529 C501 573 482 629 472 694 C467 729 475 739 490 727 C540 687 544 753 550 797 Q557 851 601 816 C613 806 628 823 616 834 C561 881 535 846 528 803 C519 748 525 726 500 747 C470 770 442 745 450 690 C460 621 479 578 450 542 C417 502 381 482 399 407 C449 189 609 156 637 -54 Q640 -63 642 -54Z M578 531 Q566 566 532 585 C520 593 530 611 544 604 Q585 581 599 538 C603 524 583 518 578 531Z" />
      </g>
    </svg>
  );
}
