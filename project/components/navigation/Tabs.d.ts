import * as React from 'react';

export interface TabItem {
  /** Stable value returned by onChange. */
  value: string;
  /** Visible label. */
  label: string;
  /** Optional count chip (e.g. items in category). */
  count?: number;
}

/**
 * Props for the segmented Tabs control.
 * @startingPoint section="Navigation" subtitle="Segmented tabs with counts" viewport="700x120"
 */
export interface TabsProps {
  /** Tab definitions. */
  items: TabItem[];
  /** Controlled active value. */
  value?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Called with the new active value. */
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}

/**
 * Segmented control for menu categories / order sections — brown active pill on a cream track.
 */
export function Tabs(props: TabsProps): JSX.Element;
