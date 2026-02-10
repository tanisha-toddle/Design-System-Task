type TriggerElementProps = {
  onClick?: React.MouseEventHandler;
  onKeyDown?: React.KeyboardEventHandler;
  tabIndex?: number;
};

export type DropdownMenuPositionType = "top" | "left" | "right" | "bottom";

export interface DropdownProps {
  trigger: React.ReactElement<TriggerElementProps>;
  children: React.ReactNode;
  isDropdownOpen: boolean;
  handleTrigger: () => void;
  handleCloseDropdown: () => void;
  dropdownMenuPosition?: DropdownMenuPositionType;
  offset?: number;
  usePortal?: boolean;
  portalRoot?: HTMLElement;
}