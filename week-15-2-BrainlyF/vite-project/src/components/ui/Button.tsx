import type { ReactElement } from "react";

type ButtonProps = {
  title: string;
  size: "lg" | "sm" | "md";
  startIcon: ReactElement;
  color: string;
  onClick?: () => void;
}

const sizeStyles = {
  "lg": "w-40 px-4 py-3 rounded-xl",
  "md": "px-4 py-2 rounded-lg",
  "sm": "px-2 py-1 rounded-md"
}

export function Button(props: ButtonProps) {
  return <button onClick={props.onClick} className={`${sizeStyles[props.size]} ${props.color}`}>
    <div className="flex justify-center gap-1.5 items-center">
    {props.startIcon}
    {props.title}
    </div>
    </button>
}