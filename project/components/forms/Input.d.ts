import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Field label rendered above the control. */
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Error message — turns the field red and overrides hint. */
  error?: string;
  /** Icon node rendered inside, on the left. */
  leadingIcon?: React.ReactNode;
  /** Style for the outer wrapper. */
  containerStyle?: React.CSSProperties;
}

/** Labelled text input with amber focus ring, optional icon, hint and error. */
export function Input(props: InputProps): JSX.Element;
