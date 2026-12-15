"use client";

import { useRef, useState } from "react";

type Props = {
  title: string;
  media?: string;
  poster?: string;
  captions?: string;
  captionsLang: string;
  placeholder: string;
  playLabel: string;
};

export function FilmPlayer({ title, media, poster, captions, captionsLang, placeholder, playLabel }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  if (!media) {
    return (
      <div className="film film--pending" style={poster ? { backgroundImage: `url(${poster})` } : undefined}>
        <div className="film__overlay">
          <span className="badge">{placeholder}</span>
          <p className="film__title">{title}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="film">
      <video ref={ref} controls={started} preload="metadata" poster={poster} playsInline aria-label={title}>
        <source src={media} type="video/mp4" />
        {captions ? <track kind="captions" src={captions} srcLang={captionsLang} label={captionsLang.toUpperCase()} default /> : null}
      </video>
      {!started ? (
        <button
          type="button"
          className="film__play"
          onClick={() => {
            setStarted(true);
            void ref.current?.play();
          }}
        >
          <span aria-hidden="true">&#9654;</span> {playLabel}
        </button>
      ) : null}
    </div>
  );
}
