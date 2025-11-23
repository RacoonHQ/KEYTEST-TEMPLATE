import { KeyDef } from './types';

export const getLayout = (platform: 'windows' | 'mac'): KeyDef[][] => {
  const isMac = platform === 'mac';

  const rows: KeyDef[][] = [
    // Row 0 (Function Keys)
    [
      { code: 'Escape', label: 'ESC', type: 'special' },
      { code: 'GAP', label: '', width: 1, type: 'special' },
      { code: 'F1', label: 'F1' },
      { code: 'F2', label: 'F2' },
      { code: 'F3', label: 'F3' },
      { code: 'F4', label: 'F4' },
      { code: 'GAP', label: '', width: 0.5, type: 'special' },
      { code: 'F5', label: 'F5' },
      { code: 'F6', label: 'F6' },
      { code: 'F7', label: 'F7' },
      { code: 'F8', label: 'F8' },
      { code: 'GAP', label: '', width: 0.5, type: 'special' },
      { code: 'F9', label: 'F9' },
      { code: 'F10', label: 'F10' },
      { code: 'F11', label: 'F11' },
      { code: 'F12', label: 'F12' },
      { code: 'GAP', label: '', width: 0.5, type: 'special' },
      { code: 'PrintScreen', label: isMac ? 'F13' : 'PrtSc' },
      { code: 'ScrollLock', label: isMac ? 'F14' : 'ScrLk' },
      { code: 'Pause', label: isMac ? 'F15' : 'Pause' },
    ],
    // Row 1 (Numbers) - 14 Keys (Reference Row)
    [
      { code: 'Backquote', label: '`' },
      { code: 'Digit1', label: '1' },
      { code: 'Digit2', label: '2' },
      { code: 'Digit3', label: '3' },
      { code: 'Digit4', label: '4' },
      { code: 'Digit5', label: '5' },
      { code: 'Digit6', label: '6' },
      { code: 'Digit7', label: '7' },
      { code: 'Digit8', label: '8' },
      { code: 'Digit9', label: '9' },
      { code: 'Digit0', label: '0' },
      { code: 'Minus', label: '-' },
      { code: 'Equal', label: '=' },
      { code: 'Backspace', label: 'Back', width: 2, type: 'special' },
      { code: 'GAP', label: '', width: 0.25, type: 'special' },
      { code: 'Insert', label: isMac ? 'Fn' : 'Ins', type: 'nav' },
      { code: 'Home', label: 'Home', type: 'nav' },
      { code: 'PageUp', label: 'PgUp', type: 'nav' },
      { code: 'GAP', label: '', width: 0.25, type: 'special' },
      { code: 'NumLock', label: isMac ? 'Clear' : 'Num', type: 'numpad' },
      { code: 'NumpadDivide', label: '/', type: 'numpad' },
      { code: 'NumpadMultiply', label: '*', type: 'numpad' },
      { code: 'NumpadSubtract', label: '-', type: 'numpad' },
    ],
    // Row 2 (QWERTY) - 14 Keys (Matches Ref)
    [
      { code: 'Tab', label: 'Tab', width: 1.5, type: 'special' },
      { code: 'KeyQ', label: 'Q' },
      { code: 'KeyW', label: 'W' },
      { code: 'KeyE', label: 'E' },
      { code: 'KeyR', label: 'R' },
      { code: 'KeyT', label: 'T' },
      { code: 'KeyY', label: 'Y' },
      { code: 'KeyU', label: 'U' },
      { code: 'KeyI', label: 'I' },
      { code: 'KeyO', label: 'O' },
      { code: 'KeyP', label: 'P' },
      { code: 'BracketLeft', label: '[' },
      { code: 'BracketRight', label: ']' },
      { code: 'Backslash', label: '\\', width: 1.5 },
      { code: 'GAP', label: '', width: 0.25, type: 'special' },
      { code: 'Delete', label: 'Del', type: 'nav' },
      { code: 'End', label: 'End', type: 'nav' },
      { code: 'PageDown', label: 'PgDn', type: 'nav' },
      { code: 'GAP', label: '', width: 0.25, type: 'special' },
      { code: 'Numpad7', label: '7', type: 'numpad' },
      { code: 'Numpad8', label: '8', type: 'numpad' },
      { code: 'Numpad9', label: '9', type: 'numpad' },
      { code: 'NumpadAdd', label: '+', type: 'numpad', width: 1 },
    ],
    // Row 3 (ASDF) - 13 Keys (Missing 1 key vs Ref = 4px adjustment)
    [
      { code: 'CapsLock', label: 'Caps', width: 1.75, type: 'special' },
      { code: 'KeyA', label: 'A' },
      { code: 'KeyS', label: 'S' },
      { code: 'KeyD', label: 'D' },
      { code: 'KeyF', label: 'F' },
      { code: 'KeyG', label: 'G' },
      { code: 'KeyH', label: 'H' },
      { code: 'KeyJ', label: 'J' },
      { code: 'KeyK', label: 'K' },
      { code: 'KeyL', label: 'L' },
      { code: 'Semicolon', label: ';' },
      { code: 'Quote', label: "'" },
      { code: 'Enter', label: 'Enter', width: 2.25, type: 'special' },
      
      // Gap Zone: 5 elements
      // Adjustment: 14 keys (Row1) - 13 keys (Row3) = 1 key * 4px = 4px
      { code: 'GAP', label: '', width: 0.25, type: 'special', widthPxAdjustment: 4 },
      { code: 'GAP', label: '', width: 1, type: 'special' },
      { code: 'GAP', label: '', width: 1, type: 'special' },
      { code: 'GAP', label: '', width: 1, type: 'special' },
      { code: 'GAP', label: '', width: 0.25, type: 'special' },
      
      // Numpad
      { code: 'Numpad4', label: '4', type: 'numpad' },
      { code: 'Numpad5', label: '5', type: 'numpad' },
      { code: 'Numpad6', label: '6', type: 'numpad' },
      { code: 'EMPTY_NUM_PLUS', label: '', type: 'special', width: 1 },
    ],
    // Row 4 (ZXCV) - 12 Keys (Missing 2 keys vs Ref = 8px adjustment)
    [
      { code: 'ShiftLeft', label: 'Shift', width: 2.25, type: 'special' },
      { code: 'KeyZ', label: 'Z' },
      { code: 'KeyX', label: 'X' },
      { code: 'KeyC', label: 'C' },
      { code: 'KeyV', label: 'V' },
      { code: 'KeyB', label: 'B' },
      { code: 'KeyN', label: 'N' },
      { code: 'KeyM', label: 'M' },
      { code: 'Comma', label: ',' },
      { code: 'Period', label: '.' },
      { code: 'Slash', label: '/' },
      { code: 'ShiftRight', label: 'Shift', width: 2.75, type: 'special' },
      
      // Gap Zone: 5 elements
      // Adjustment: 14 keys (Row1) - 12 keys (Row4) = 2 keys * 4px = 8px
      { code: 'GAP', label: '', width: 0.25, type: 'special', widthPxAdjustment: 8 },
      { code: 'GAP', label: '', width: 1, type: 'special' },
      { code: 'ArrowUp', label: '↑', type: 'arrow' },
      { code: 'GAP', label: '', width: 1, type: 'special' },
      { code: 'GAP', label: '', width: 0.25, type: 'special' },
      
      // Numpad
      { code: 'Numpad1', label: '1', type: 'numpad' },
      { code: 'Numpad2', label: '2', type: 'numpad' },
      { code: 'Numpad3', label: '3', type: 'numpad' },
      { code: 'NumpadEnter', label: 'Ent', type: 'numpad', width: 1 },
    ],
    // Row 5 (Bottom)
    [
      // Left Cluster
      { code: 'ControlLeft', label: isMac ? '⌃' : 'Ctrl', width: 1.25, type: 'special' },
      { code: 'MetaLeft', label: isMac ? '⌘' : 'Win', width: 1.25, type: 'special' },
      { code: 'AltLeft', label: isMac ? '⌥' : 'Alt', width: 1.25, type: 'special' },
      
      // Space
      { code: 'Space', label: '', width: 6.25, type: 'standard' },
      
      // Right Cluster
      { code: 'AltRight', label: isMac ? '⌥' : 'Alt', width: 1.25, type: 'special' },
      { code: 'MetaRight', label: isMac ? '⌘' : 'Win', width: 1.25, type: 'special' },
      { code: 'ContextMenu', label: isMac ? '⌃' : 'Menu', width: 1.25, type: 'special' }, 
      { code: 'ControlRight', label: isMac ? '' : 'Ctrl', width: isMac ? 0 : 1.25, type: isMac ? 'special' : 'special' },
      
      // Gap Zone
      // Alignment Fix:
      // Row 1/2 has 14 keys (Ref).
      // Row 5 Win has 8 keys. Diff = 6 keys. 6 * 4px = 24px adjustment.
      // Row 5 Mac has 7 keys. Diff = 7 keys. 7 * 4px = 28px adjustment.
      { code: 'GAP', label: '', width: isMac ? 1.5 : 0.25, type: 'special', widthPxAdjustment: isMac ? 28 : 24 },
      { code: 'ArrowLeft', label: '←', type: 'arrow' },
      { code: 'ArrowDown', label: '↓', type: 'arrow' },
      { code: 'ArrowRight', label: '→', type: 'arrow' },
      { code: 'GAP', label: '', width: 0.25, type: 'special' },
      
      // Numpad Cluster
      { code: 'Numpad0', label: '0', width: 2, type: 'numpad' },
      { code: 'NumpadDecimal', label: '.', type: 'numpad' },
      { code: 'EMPTY_NUM_ENT', label: '', type: 'special', width: 1 },
    ],
  ];

  return rows.map(row => {
    return row.filter(k => k.width !== 0);
  });
};