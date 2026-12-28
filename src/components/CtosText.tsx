import { useContext } from "react";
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
  const { text, play } = useCtosText(value, {
    ...(duration !== undefined ? { duration } : {}),
    autoPlay: autoPlay && revealed,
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
    <span {...rest} onClick={handleClick}>
      {text}
    </span>
  );
}
