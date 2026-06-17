import * as React from 'react';

/**
 * Props for the comanda status / label pill.
 * @startingPoint section="Core" subtitle="Status badges & tones" viewport="700x150"
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Comanda order status — sets colour AND default label (override with children). */
  status?: 'nuevo' | 'preparando' | 'listo' | 'entregado' | 'pagado';
  /** Generic tone when not using `status`. */
  tone?: 'brand' | 'amber' | 'red' | 'olive' | 'neutral' | 'solid';
  /** Show a leading status dot. */
  dot?: boolean;
  children?: React.ReactNode;
}

/**
 * Status pill — the comanda lifecycle badge (nuevo → pagado) and generic label tones.
 */
export function Badge(props: BadgeProps): JSX.Element;
