import { useState } from "react";
import { Play } from "lucide-react";
import { Section } from "./Section";
import { useSiteContent } from "@/lib/site-content";
import type { VideoReview } from "@/lib/site-data";

function toEmbed(url: string): { type: "iframe" | "video"; src: string } {
  const u = (url ?? "").trim();
  const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
  if (yt) return { type: "iframe", src: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { type: "iframe", src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
  return { type: "video", src: u };
}

function ytThumb(url: string): string | undefined {
  const yt = (url ?? "").match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/);
  return yt ? `https://img.youtube.com/vi/${yt[1]}/hqdefault.jpg` : undefined;
}

function isPortrait(review: VideoReview): boolean {
  return review.orientation === "portrait";
}

function ReviewCard({ review }: { review: VideoReview }) {
  const [playing, setPlaying] = useState(false);
  const embed = toEmbed(review.videoUrl);
  const poster = review.thumbnail || ytThumb(review.videoUrl);
  const frame = isPortrait(review) ? "aspect-[9/16]" : "aspect-video";

  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-white">
      <div className={`relative ${frame} bg-ink`}>
        {!playing ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play video review from ${review.name}`}
          >
            {poster ? (
              <img src={poster} alt={`${review.name} video testimonial`} loading="lazy" className="h-full w-full object-cover" />
            ) : (
              <span className="absolute inset-0 bg-gradient-to-br from-ink via-ink to-teal/60" />
            )}
            <span className="absolute inset-0 bg-ink/35 transition-colors group-hover:bg-ink/20" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-teal text-white shadow-lg transition-transform group-hover:scale-110">
                <Play className="h-6 w-6 translate-x-[1px]" fill="currentColor" />
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 p-4 text-left text-sm font-medium text-white/90">
              Watch testimonial
            </span>
          </button>
        ) : embed.type === "iframe" ? (
          <iframe
            src={embed.src}
            title={`${review.name} video testimonial`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            src={embed.src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-contain"
          />
        )}
      </div>
      <figcaption className="p-6">
        <div className="font-semibold text-ink">{review.name}</div>
        {review.book && <div className="text-sm italic text-teal">{review.book}</div>}
        {review.quote && <p className="mt-3 text-sm leading-relaxed text-ink-soft">"{review.quote}"</p>}
      </figcaption>
    </figure>
  );
}

function PlaceholderCard({ label }: { label: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-dashed border-border bg-white/60">
      <div className="relative grid aspect-video place-items-center bg-ink/90">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-teal/80 text-white">
          <Play className="h-6 w-6 translate-x-[1px]" fill="currentColor" />
        </span>
      </div>
      <div className="p-6">
        <div className="font-semibold text-ink">{label}</div>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Author video testimonial coming soon.
        </p>
      </div>
    </div>
  );
}

export function VideoReviews() {
  const reviews = useSiteContent<VideoReview[]>("videoReviews") ?? [];
  const valid = (reviews ?? []).filter((r) => r && r.videoUrl);

  // Portrait clips are tall, so they read better four-up than three-up.
  const allPortrait = valid.length > 0 && valid.every(isPortrait);
  const cols = allPortrait && valid.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";

  return (
    <Section
      id="video-testimonials"
      variant="cream"
      eyebrow="Video Testimonials"
      title="Hear it straight from our authors"
      intro="Real authors, real launches — recorded in their own words."
    >
      <div className={`grid gap-8 sm:grid-cols-2 ${cols}`}>
        {valid.length
          ? valid.map((r, i) => <ReviewCard key={`${r.name}-${i}`} review={r} />)
          : ["Author testimonial", "Author testimonial", "Author testimonial"].map((l, i) => (
              <PlaceholderCard key={i} label={l} />
            ))}
      </div>
    </Section>
  );
}
