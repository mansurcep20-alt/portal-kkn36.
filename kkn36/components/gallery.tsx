"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { Media } from "@/lib/types";

const youtubeId = (u: string) => u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/)?.[1];

export function Gallery({ items }: { items: Media[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const move = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);
  useEffect(() => {
    const el = dialog.current;
    if (index !== null && el && !el.open) el.showModal();
  }, [index]);
  const current = index === null ? null : items[index];
  return (
    <>
      <div className="columns-2 gap-4 md:columns-3">
        {items.map((m, i) => {
          const yt = youtubeId(m.media_url);
          return (
            <button key={m.id} type="button" onClick={() => setIndex(i)} aria-label={`Buka ${m.title}`} className="group relative mb-4 block w-full cursor-pointer break-inside-avoid overflow-hidden bg-mist text-left">
              {m.media_type === "foto" || yt ? (
                // eslint-disable-next-line @next/next/no-img-element -- rasio asli dibutuhkan untuk tata letak masonry
                <img src={yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : m.media_url} alt={m.title} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
              ) : (
                <video src={m.media_url} muted preload="metadata" className="w-full" />
              )}
              {m.media_type === "video" && <Play className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white" />}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-10 text-sm font-semibold text-white">{m.title}</span>
            </button>
          );
        })}
      </div>
      <dialog ref={dialog} onClose={() => setIndex(null)} aria-label="Pratinjau dokumentasi"
        onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }}
        className="m-auto w-[min(94vw,1000px)] bg-black p-3 text-white backdrop:bg-black/85">
        {current && (
          <>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm"><strong>{current.title}</strong> · {current.category}</p>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Tutup" className="p-1"><X /></button>
            </div>
            {youtubeId(current.media_url) ? (
              <iframe key={current.id} title={current.title} src={`https://www.youtube-nocookie.com/embed/${youtubeId(current.media_url)}`} allowFullScreen className="aspect-video w-full" />
            ) : current.media_type === "video" ? (
              <video key={current.id} src={current.media_url} controls autoPlay className="max-h-[70vh] w-full" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.media_url} alt={current.title} className="mx-auto max-h-[70vh] w-auto" />
            )}
            <div className="mt-3 flex justify-between">
              <button type="button" onClick={() => move(-1)} className="btn"><ChevronLeft className="size-4" />Sebelumnya</button>
              <button type="button" onClick={() => move(1)} className="btn">Berikutnya<ChevronRight className="size-4" /></button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
