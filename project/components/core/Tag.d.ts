import * as React from 'react';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Colour family. */
  tone?: 'neutral' | 'brand' | 'amber' | 'red' | 'olive';
  /** Optional leading dot colour (CSS colour or token var). */
  dotColor?: string;
  /** When provided, renders a removable ✕ and calls this on click. */
  onRemove?: () => void;
  children?: React.ReactNode;
}

/** Menu / category / filter chip — "Picante", "Del día", "Sin TACC". */
export function Tag(props: TagProps): JSX.Element;
