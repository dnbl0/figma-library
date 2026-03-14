import type { HTMLAttributes, ReactNode } from "react";
import styles from "./ContentBlockInnerContainer.module.css";

export type Props = {
  children?: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLDivElement>;

export function Component({ children, className, ...rest }: Props) {
  const classes = [styles.root, className].filter(Boolean).join(" ");

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

export default Component;
