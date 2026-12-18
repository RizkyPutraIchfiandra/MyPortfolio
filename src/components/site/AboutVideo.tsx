import { useRef, useState } from "react";
import { Play } from "lucide-react";

export function AboutVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  return (
    <figure className="fcard aboutvid rv">
      <div className="aboutvid__bar">
        <div>
          <span className="eyebrow">Video perkenalan</span>
          <h3>Kenalan dulu — versi 3 menit.</h3>
        </div>
        <span className="aboutvid__meta">3:00 · EN · subtitle ID</span>
      </div>
      <div className="aboutvid__frame">
        <video
          ref={ref}
          src="/kenalan-dulu.mp4"
          poster="/kenalan-dulu-poster.jpg"
          playsInline
          preload="none"
          controls={started}
          onPlay={() => setStarted(true)}
        />
        {!started && (
          <button
            type="button"
            className="aboutvid__play"
            onClick={() => void ref.current?.play()}
            aria-label="Putar video perkenalan 3 menit"
          >
            <Play aria-hidden="true" />
            Tonton video
          </button>
        )}
      </div>
    </figure>
  );
}
