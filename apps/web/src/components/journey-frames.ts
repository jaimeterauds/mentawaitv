import type { Asset, Chapter } from "@/lib/prototype-story";

export const stops = [0, 0.35, 0.7, 1] as const;
export const chapterSpan = 1.3;
const overlap = .3;
export const clamp = (value: number) => Math.min(1, Math.max(0, value));
export function ease(value: number) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

type Frame = { asset: Asset; at: number };

export function frameCues(chapters: Chapter[]) {
  const frames: Frame[] = [];
  const insets: Frame[] = [];
  chapters.forEach(({ shots }, chapter) => {
    shots.forEach((shot, cue) => {
      const at = chapter * chapterSpan + stops[cue];
      const previous = frames[frames.length - 1]?.asset;
      if (!previous || previous.src !== shot.src || previous.focus !== shot.focus || previous.mobileFocus !== shot.mobileFocus || previous.review !== shot.review) {
        frames.push({ asset: shot, at });
      }
      if (shot.inset) insets.push({ asset: shot.inset, at });
    });
  });
  return { frames, insets };
}

export function connectJourneyFrames(frames: Frame[], nodes: NodeListOf<HTMLDivElement>, wake: () => void) {
  const layers = frames.map(({ at }, index) => ({
    at,
    node: nodes[index],
    image: nodes[index].querySelector("img")!,
    status: "idle" as "idle" | "loading" | "ready" | "failed",
  }));
  const listeners = new AbortController();
  let position = 0;
  let painted: number[] = [];
  let lastUpdate = 0;

  function load(index: number) {
    const scene = layers[index];
    if (!scene || scene.status !== "idle") return;
    scene.status = "loading";
    scene.node.dataset.buffered = "";
    const { image } = scene;
    const settle = (ready: boolean) => {
      if (listeners.signal.aborted) return;
      scene.status = ready ? "ready" : "failed";
      wake();
    };
    const decode = () => image.decode().then(() => settle(true), () => settle(image.naturalWidth > 0));
    const options = { once: true, signal: listeners.signal };
    image.addEventListener("load", decode, options);
    image.addEventListener("error", () => settle(false), options);
    if (index !== 0) image.loading = "eager";
    if (image.complete && image.currentSrc) {
      if (image.naturalWidth > 0) void decode();
      else settle(false);
    }
  }

  function paint(target: number, now: number) {
    let nearest = 0;
    while (layers[nearest + 1]?.at <= target) nearest++;
    load(nearest);
    load(nearest + 1);
    load(nearest - 1);

    // Keep the last full frame under the transition until the next image is decoded.
    const waiting = layers.findIndex(layer => layer.at > position && layer.at - overlap < target && (layer.status === "idle" || layer.status === "loading"));
    if (waiting >= 0) load(waiting);
    const limit = layers[0].status === "loading" ? 0 : waiting < 0 ? target : Math.max(position, layers[waiting].at - overlap);
    const elapsed = lastUpdate ? Math.min(40, now - lastUpdate) : 16;
    const delta = limit - position;
    position = Math.abs(delta) < .002 ? limit : position + delta * (1 - Math.exp(-elapsed / 52));
    lastUpdate = now;

    let base = 0;
    for (let index = 1; index < layers.length && layers[index].at <= position; index++) {
      if (layers[index].status !== "failed") base = index;
    }
    const next = layers.findIndex((layer, index) => index > base && layer.status !== "failed");
    const blend = next < 0 || layers[next].status !== "ready" ? 0 : ease((position - layers[next].at + overlap) / overlap);
    const visible = blend > 0 ? [base, next] : [base];
    for (const index of painted) {
      if (!visible.includes(index)) delete layers[index].node.dataset.visible;
    }
    for (const index of visible) {
      const layer = layers[index];
      const end = layers[index + 1]?.at ?? layer.at + chapterSpan;
      const drift = clamp((position - layer.at + overlap) / (end - layer.at + overlap));
      layer.node.dataset.visible = "";
      layer.node.style.setProperty("--frame-opacity", String(index === base ? 1 : blend));
      layer.node.style.setProperty("--frame-drift", String(drift));
    }
    painted = visible;
    return { position, active: blend > .5 ? next : base, moving: position !== limit };
  }

  load(0);
  return { paint, disconnect: () => listeners.abort() };
}
