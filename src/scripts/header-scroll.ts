const topTolerance = 2;
const directionThreshold = 12;
const anchorSettleDelay = 180;
const openOrFocused = ":has(details[open], :focus-visible)";

export function trackHeaderScroll(header: HTMLElement) {
  const overlay = header.hasAttribute("data-overlay");
  let lastY = 0;
  let direction = 0;
  let directionStart = 0;
  let frame = 0;
  let anchorTimer: number | undefined;

  function show(atTop: boolean) {
    if (overlay) header.toggleAttribute("data-solid", !atTop);
    header.toggleAttribute("data-floating", !atTop);
    header.removeAttribute("data-scroll-hidden");
  }

  function update() {
    frame = 0;
    const y = Math.max(0, window.scrollY);
    const movement = Math.sign(y - lastY);

    if (y <= topTolerance || anchorTimer !== undefined || header.matches(openOrFocused)) {
      show(y <= topTolerance);
      direction = 0;
      directionStart = y;
    } else if (movement) {
      if (movement !== direction) {
        direction = movement;
        directionStart = lastY;
      }

      if (Math.abs(y - directionStart) >= directionThreshold) {
        if (direction > 0) header.toggleAttribute("data-scroll-hidden", true);
        else show(false);
      }
    }

    lastY = y;
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function cancelAnchor() {
    window.clearTimeout(anchorTimer);
    anchorTimer = undefined;
  }

  function holdForAnchor() {
    window.clearTimeout(anchorTimer);
    anchorTimer = window.setTimeout(cancelAnchor, anchorSettleDelay);
    scheduleUpdate();
  }

  function resetPosition() {
    lastY = Math.max(0, window.scrollY);
    direction = 0;
    directionStart = lastY;
    show(lastY <= topTolerance);
  }

  function restore() {
    resetPosition();
    if (window.location.hash) holdForAnchor();
  }

  window.addEventListener("scroll", () => {
    if (anchorTimer !== undefined) holdForAnchor();
    else scheduleUpdate();
  }, { passive: true });
  window.addEventListener("wheel", cancelAnchor, { passive: true });
  window.addEventListener("touchmove", cancelAnchor, { passive: true });
  window.addEventListener("pageshow", restore);
  window.addEventListener("hashchange", () => {
    if (window.location.hash) restore();
  });

  header.addEventListener("focusin", scheduleUpdate);
  header.addEventListener("toggle", scheduleUpdate, true);
  header.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (link?.hash && link.origin === window.location.origin && link.pathname === window.location.pathname) {
      resetPosition();
      holdForAnchor();
    }
  });

  restore();
}
