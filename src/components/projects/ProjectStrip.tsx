import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import type { ProjectItem } from "@/types";
import { ArrowIcon } from "@/components/ui/Icons";
import { srcSet } from "@/utils/images";

const Wrap = styled.section`
  margin-bottom: 72px;

  @media (max-width: 720px) {
    margin-bottom: 44px;
  }
`;

/** A row of pictures from edge to edge: swipe it, drag it with a mouse, or use the arrows. */
const Strip = styled.ul`
  --edge: max(32px, calc(50vw - 612px));
  display: flex;
  gap: 24px;
  width: 100vw;
  margin: 0 calc(50% - 50vw);
  padding: 4px var(--edge);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  scroll-padding-inline: var(--edge);
  scrollbar-width: none;
  cursor: grab;

  &::-webkit-scrollbar {
    display: none;
  }

  &.dragging {
    cursor: grabbing;
    scroll-snap-type: none;
    user-select: none;
  }

  li {
    flex: none;
    width: min(400px, 72vw);
    scroll-snap-align: start;
  }

  a {
    display: block;
    text-decoration: none;
    cursor: inherit;
  }

  a:focus-visible {
    border-radius: 16px;
  }

  img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    border-radius: 16px;
    background: ${({ theme }) => theme.surfaceElevated};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.cardBorder};
  }

  span {
    display: block;
    margin-top: 12px;
    font-weight: 500;
  }

  a:hover span {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  @media (max-width: 720px) {
    --edge: 20px;
    gap: 14px;

    img {
      border-radius: 12px;
    }
  }
`;

const Arrows = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;

  button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border: 1px solid ${({ theme }) => theme.cardBorder};
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    transition:
      border-color 0.15s ease,
      opacity 0.15s ease;
  }

  button:hover {
    border-color: ${({ theme }) => theme.fontColor};
  }

  button:first-child svg {
    transform: scaleX(-1);
  }

  button:focus-visible {
    border-radius: 50%;
  }

  button[aria-disabled="true"] {
    opacity: 0.35;
    cursor: default;
    border-color: ${({ theme }) => theme.cardBorder};
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const glide = (): ScrollBehavior =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";

export const ProjectStrip = ({ projects }: { projects: ProjectItem[] }) => {
  const strip = useRef<HTMLUListElement>(null);
  const drag = useRef({ down: false, moved: false, x: 0, speed: 0, time: 0 });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = strip.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 4);
    setAtEnd(el.scrollLeft > el.scrollWidth - el.clientWidth - 4);
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const step = (direction: 1 | -1) => {
    const el = strip.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const size = card.clientWidth + parseFloat(getComputedStyle(el).columnGap);
    const count = Math.max(1, Math.floor(innerWidth / size) - 1);
    el.scrollBy({ left: direction * size * count, behavior: glide() });
  };

  // Touch and trackpads already scroll by themselves; only a mouse needs dragging.
  const onPointerDown = (event: PointerEvent) => {
    drag.current.moved = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {
      down: true,
      moved: false,
      x: event.clientX,
      speed: 0,
      time: event.timeStamp,
    };
  };

  const onPointerMove = (event: PointerEvent) => {
    const el = strip.current;
    const state = drag.current;
    if (!el || !state.down) return;
    const distance = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(distance) < 6) return;
      state.moved = true;
      el.setPointerCapture(event.pointerId);
      el.classList.add("dragging");
    }
    el.scrollLeft -= distance;
    state.speed = distance / Math.max(1, event.timeStamp - state.time);
    state.x = event.clientX;
    state.time = event.timeStamp;
  };

  const onPointerUp = (event: PointerEvent) => {
    const el = strip.current;
    const state = drag.current;
    if (!el || !state.down) return;
    state.down = false;
    if (!state.moved) return;
    el.classList.remove("dragging");
    // Carry on a little in the direction of a flick.
    const speed = event.timeStamp - state.time < 80 ? state.speed : 0;
    el.scrollBy({ left: -speed * 260, behavior: glide() });
  };

  // Letting go after a drag shouldn't open the project under the mouse.
  const onClickCapture = (event: MouseEvent) => {
    if (!drag.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.moved = false;
  };

  return (
    <Wrap aria-label="More client websites">
      <Strip
        ref={strip}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        {projects.map((project) => (
          <li key={project.id}>
            <Link to={`/project/${project.slug}`} viewTransition>
              <img
                src={project.image}
                srcSet={srcSet("thumbs", project.imageName)}
                sizes="(max-width: 555px) 72vw, 400px"
                alt=""
                loading="lazy"
                width={640}
                height={400}
              />
              <span>{project.title}</span>
            </Link>
          </li>
        ))}
      </Strip>
      <Arrows>
        <button
          type="button"
          aria-label="Previous websites"
          aria-disabled={atStart}
          onClick={() => step(-1)}
        >
          <ArrowIcon />
        </button>
        <button
          type="button"
          aria-label="Next websites"
          aria-disabled={atEnd}
          onClick={() => step(1)}
        >
          <ArrowIcon />
        </button>
      </Arrows>
    </Wrap>
  );
};
