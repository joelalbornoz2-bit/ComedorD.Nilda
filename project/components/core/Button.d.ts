import * as React from 'react';

/**
 * Props for the Doña Nilda Button.
 * @startingPoint section="Core" subtitle="Button variants & sizes" viewport="700x220"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. primary=brown, accent=amber, danger=red, secondary=outline, ghost=text. */
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';
  /** sm 36px · md 44px (default, meets tap target) · lg 54px */
  size?: 'sm' | 'md' | 'lg';
  /** Element rendered before the label (icon node). */
  iconLeft?: React.ReactNode;
  /** Element rendered after the label (icon node). */
  iconRight?: React.ReactNode;
  /** Stretch to container width. */
  fullWidth?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}

/**
 * Primary action control for Doña Nilda — warm, chunky, friendly with a press bounce.
 */
export function Button(props: ButtonProps): JSX.Element;
