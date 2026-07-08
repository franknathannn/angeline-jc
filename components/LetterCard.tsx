import { Ribbon } from "./Ribbon";

type LetterProps = {
  heading: string;
  paragraphs: string[];
  signOff: string;
  photo?: { src: string; caption: string };
};

export function LetterCard({ heading, paragraphs, signOff, photo }: LetterProps) {
  return (
    <div className="relative mx-auto max-w-2xl">
      <div className="relative rounded-sm bg-[var(--ivory)] px-7 py-10 sm:px-12 sm:py-14 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.65)]">
        <Ribbon className="left-1/2 -translate-x-1/2" />
        <p className="text-center text-[11px] uppercase tracking-[0.25em] text-[var(--wine-700)]/70 mb-8">
          {heading}
        </p>

        <div className="space-y-6 text-[17px] sm:text-[18px] leading-[1.9] font-serif-alt italic text-[var(--ink)]">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {photo && (
          <figure className="mx-auto mt-10 w-[190px] rotate-[1.5deg]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[var(--wine-800)] p-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)]">
              <div className="relative h-full w-full overflow-hidden rounded-[1px]">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.opacity = "0";
                  }}
                />
              </div>
            </div>
            <figcaption className="mt-2 text-center text-[12px] italic text-[var(--wine-700)]/70">
              {photo.caption}
            </figcaption>
          </figure>
        )}

        <p className="mt-10 text-right text-[16px] font-serif-alt italic text-[var(--wine-700)]">
          {signOff}
        </p>
      </div>
    </div>
  );
}
