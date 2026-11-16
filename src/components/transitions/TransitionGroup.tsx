import type { CSSProperties, ReactElement, ReactNode } from "react";
import { cloneElement, isValidElement } from "react";

type StaggerableProps = { style?: CSSProperties };

type TransitionGroupProps = {
  children: ReactNode;
  className?: string;
  stagger?: number; // ms between items
};

export default function TransitionGroup({
  children,
  className = "",
  stagger = 60,
}: TransitionGroupProps) {
  const items = Array.isArray(children)
    ? children
    : children == null
      ? []
      : [children];

  return (
    <div className={`transition-group ${className}`}>
      {items.map((child, i) => {
        if (isValidElement(child)) {
          const el = child as ReactElement<StaggerableProps>;
          return cloneElement(el, {
            style: {
              ...(el.props.style ?? {}),
              transitionDelay: `${i * stagger}ms`,
            },
          });
        }
        return child;
      })}
    </div>
  );
}
