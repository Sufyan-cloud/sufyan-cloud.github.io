import Image, { type StaticImageData } from "next/image";

type Props = {
  src: StaticImageData;
  alt: string;
  /** What the link says */
  link: string;
  /**
   * The part to show, as fractions of the whole picture: [--x0:0.2] [--y0:0.1] [--x1:0.6] [--y1:0.5].
   * They're CSS variables, so phones can get a smaller part that's still big enough to read.
   * Going below 0 or above 1 adds an empty edge; give the frame the picture's background colour then.
   */
  view?: string;
  /** Rings and numbers, placed in percentages of the whole picture */
  children?: React.ReactNode;
};

const width = "(var(--x1) - var(--x0))";
const height = "(var(--y1) - var(--y0))";

/** A diagram, or the part of it that can be read at this size. It links to the whole thing. */
export function Diagram({ src, alt, link, view = "[--x0:0] [--y0:0] [--x1:1] [--y1:1]", children }: Props) {
  return (
    <a href={src.src} className="group relative block rounded-xl">
      <span
        className={`relative block overflow-hidden rounded-xl border border-white/10 ${view}`}
        style={{ aspectRatio: `calc(${width} * ${src.width}) / calc(${height} * ${src.height})` }}
      >
        <span
          className="absolute"
          style={{
            width: `calc(100% / ${width})`,
            left: `calc(-100% * var(--x0) / ${width})`,
            top: `calc(-100% * var(--y0) / ${height})`,
          }}
        >
          <Image src={src} alt={alt} placeholder="blur" className="h-auto w-full max-w-none" />
          {children}
        </span>
      </span>
      <span className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-ink px-4 text-sm font-medium text-white transition-colors group-hover:border-lilac group-hover:text-lilac lg:absolute lg:bottom-3 lg:right-3 lg:mt-0">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
        </svg>
        {link}
      </span>
    </a>
  );
}
