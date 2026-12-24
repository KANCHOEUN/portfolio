// Share the active player and resume positions across the project's demo sections.
export function createDemoPlayback() {
  const positions = new Map<string, number>();
  let active: { video: HTMLVideoElement; release: () => void } | undefined;

  function attach(video: HTMLVideoElement) {
    const source = video.getAttribute("src") ?? "";
    if (!source) return;
    const url = source.split("#")[0];
    function resumeSource() {
      const time = positions.get(url);
      return time === undefined ? source : `${url}#t=${time}`;
    }
    if (positions.has(url)) video.src = resumeSource();

    function release() {
      if (active?.video === video) active = undefined;
      video.pause();
      if (video.ended) positions.delete(url);
      else if (video.readyState >= video.HAVE_METADATA)
        positions.set(url, video.currentTime);

      // pause() alone leaves a partial download running. Resetting src cancels
      // the request and preload="none" defers the new one until explicit play.
      if (video.networkState === video.NETWORK_LOADING) {
        video.src = resumeSource();
      }
    }

    function play() {
      if (video.paused || active?.video === video) return;
      active?.release();
      active = { video, release };
    }

    video.addEventListener("play", play);
    return () => {
      video.removeEventListener("play", play);
      release();
    };
  }

  function stopWithin(container: Element) {
    if (active && container.contains(active.video)) active.release();
  }

  return { attach, stopWithin };
}
