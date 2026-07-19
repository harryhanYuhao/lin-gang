import { type ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/** Centered max-width wrapper used across every page section. */
export function Container({ children, className = "" }: ContainerProps) {
  return <div className={`container-tight ${className}`}>{children}</div>;
}
