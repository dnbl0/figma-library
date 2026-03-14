import cn from "classnames";
import { RefObject, useContext, useImperativeHandle, useRef } from "react";

import { getBorderRadiusProps } from "@/components/BorderRadius/BorderRadius";
import { Box, getBoxProps } from "@/components/Box/Box";
import { getFocusOutlineProps } from "@/components/FocusOutline/FocusOutline";
import { getStackProps } from "@/components/Stack/Stack";
import { SVGAdd } from "@/components/SVGIcon/static/SVGAdd";
import { SVGChevronDown } from "@/components/SVGIcon/static/SVGChevronDown";
import { SVGSubtract } from "@/components/SVGIcon/static/SVGSubtract";
import { Typography } from "@/components/Typography/Typography";
import { mergeProps } from "@/utils/reactExtensions";

import styles from "./Accordion.module.scss";
import { AccordionGroupContext } from "../AccordionGroup/AccordionGroup";
import { Divider } from "../Divider/Divider";

type AccordionVariant = "default" | "adjacent";

export type AccordionProps = {
  /**
   * Provide a label for the Accordion
   */
  label: string;

  /**
   * current state of accordion (controlled)
   */
  isOpen?: boolean;

  /**
   * Accordion content
   */
  children: string | React.ReactNode;

  /** `arrow` will be the default icon, `equation` will be the `+` and `-` when opened */
  iconStyle?: "arrow" | "equation";

  /**
   * ariaLabel of the Accordion
   */
  ariaLabel?: string;

  /**
   * Provide custom class for Accordion
   */
  className?: string | undefined;

  /**
   * Default sets the justify content of label and icon to space-between
   * adjacent sets the justify content of label and icon to flex-start
   */
  variant?: AccordionVariant;

  /**
   * Ref to access Accordion special methods
   */
  accordionRef?: RefObject<AccordionRef>;
};

export type AccordionRef = {
  open: () => void;
};

/**
 * Accordion should be used within an `AccordionGroup`. It displays extra content when opened
 *
 * ## Usage
 *
 * ```tsx
 * <Accordion label="Accordion Label">Accordion content. Can be a string or React Component</Accordion>
 * ```
 */
export const Accordion: React.FC<AccordionProps> = ({
  isOpen: open,
  label,
  children,
  iconStyle = "arrow",
  ariaLabel = "accordion",
  className,
  variant = "default",
  accordionRef,
}) => {
  const { name, showDivider } = useContext(AccordionGroupContext);
  const isAdjacentVariant = variant === "adjacent";
  const spacing = isAdjacentVariant ? "3xs" : "xs";
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useImperativeHandle(accordionRef, () => ({
    open: () => {
      if (detailsRef.current) {
        detailsRef.current.open = true;
      }
    },
  }));

  return (
    <>
      <details
        ref={detailsRef}
        aria-label={ariaLabel}
        className={cn(styles.detailsContainer, className)}
        open={open}
        name={name}
      >
        <summary
          {...mergeProps(
            getFocusOutlineProps({ outlineOffSet: "smallest" }),
            getBorderRadiusProps("small"),
            getBoxProps({ px: "xs", py: "even-less" }),
            getStackProps({
              spacing: spacing,
              alignItems: "center",
            }),
            {
              className: cn(styles.labelContainer, {
                [styles.adjacent]: isAdjacentVariant,
              }),
            }
          )}
        >
          <Typography component="span" variant="s2" fontWeight="regular">
            {label}
          </Typography>
          {iconStyle === "arrow" ? (
            <div className={styles.arrowIconDetails}>
              <SVGChevronDown width={16} height={16} />
            </div>
          ) : (
            <div className={styles.equationContainer}>
              <SVGAdd width={16} height={16} className={styles.add} />
              <SVGSubtract width={16} height={16} className={styles.subtract} />
            </div>
          )}
        </summary>
        <Box px="xs" pb="even-less">
          <div>{children}</div>
        </Box>
      </details>
      {showDivider && <Divider variant="dark" />}
    </>
  );
};
