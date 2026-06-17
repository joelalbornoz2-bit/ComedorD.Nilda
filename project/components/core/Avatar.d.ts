import * as React from 'react';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image URL; falls back to initials from `name`. */
  src?: string;
  /** Full name — initials are derived from this. */
  name?: string;
  /** Diameter in px. */
  size?: number;
  /** Background tone when showing initials. */
  tone?: 'brown' | 'amber' | 'olive' | 'red';
}

/** Round identity chip for mozos/waiters — image or derived initials. */
export function Avatar(props: AvatarProps): JSX.Element;
