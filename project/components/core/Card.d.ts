import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** Shadow depth. */
  elevation?: 'none' | 'xs' | 'sm' | 'md' | 'lg';
  /** Inner padding preset. */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Adds a hover lift for tappable cards (menu items, comanda tickets). */
  interactive?: boolean;
  /** Element/tag to render as. */
  as?: any;
  children?: React.ReactNode;
}

/** Warm white surface container with soft brown shadow and 16px radius. */
export function Card(props: CardProps): JSX.Element;
