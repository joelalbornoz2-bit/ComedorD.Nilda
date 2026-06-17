import * as React from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Label above the control. */
  label?: string;
  /** Helper text below. */
  hint?: string;
  /** `<option>` elements. */
  children?: React.ReactNode;
  containerStyle?: React.CSSProperties;
}

/** Styled native select (keeps native behaviour) with a brown chevron. */
export function Select(props: SelectProps): JSX.Element;
