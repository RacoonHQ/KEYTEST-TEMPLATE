export interface KeyDef {
  code: string;
  label: string;
  width?: number; // base unit is 1 (approx 48px or 3rem)
  type?: 'standard' | 'nav' | 'numpad' | 'arrow' | 'special';
  row?: number;
  widthPxAdjustment?: number; // Adjustment in pixels for alignment correction
}

export interface MouseState {
  x: number;
  y: number;
  left: boolean;
  middle: boolean;
  right: boolean;
  btn3: boolean; // Back
  btn4: boolean; // Forward
  scrollDeltaY: number;
}

export interface KeyHistoryItem {
  key: string;
  code: string;
  timestamp: number;
}