import { useContext, useEffect, useRef, useState } from "react";
import type { MouseEvent, HTMLAttributes } from "react";
import { useCtosText } from "../hooks/useCtosText";
import { CtosRevealContext } from "./ctosReveal";

type Piece = string | number | null | undefined | false;

type Props = Omit<HTMLAttributes<HTMLSpanElement>, "children"> & {
  children: Piece | Piece[];
  duration?: number;
  autoPlay?: boolean;
  playOnPress?: boolean;
  trigger?: string | number | boolean;
};

export default function CtosText({
  children,
  duration,
  autoPlay = true,
  playOnPress = false,
  trigger,
  onClick,
  ...rest
}: Props) {
  const value = (Array.isArray(children) ? children : [children])
    .filter((c) => c !== null && c !== undefined && c !== false)
    .join("");

  const revealed = useContext(CtosRevealContext);
  const spanRef = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = spanRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { text, play } = useCtosText(value, {
    ...(duration !== undefined ? { duration } : {}),
    autoPlay: autoPlay && revealed && isInView,
    ...(revealed && trigger !== undefined ? { trigger } : {}),
  });

  const handleClick =
    playOnPress || onClick
      ? (event: MouseEvent<HTMLSpanElement>) => {
          if (playOnPress) play();
          onClick?.(event);
        }
      : undefined;

  return (
    <span ref={spanRef} {...rest} onClick={handleClick}>
      {text}
    </span>
  );
}
