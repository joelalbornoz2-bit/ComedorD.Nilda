import * as React from 'react';

export interface QtyStepperProps {
  /** Current quantity. */
  value?: number;
  /** Lower bound (default 0). */
  min?: number;
  /** Upper bound (default 99). */
  max?: number;
  /** Called with the new clamped value. */
  onChange?: (n: number) => void;
  /** Control height. */
  size?: 'sm' | 'md' | 'lg';
  style?: React.CSSProperties;
}

/** −/＋ quantity stepper with big tap targets — for adding dishes to a comanda. */
export function QtyStepper(props: QtyStepperProps): JSX.Element;
