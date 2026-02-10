type TriggerElementProps = {
  onClick?: React.MouseEventHandler;
  onKeyDown?: React.KeyboardEventHandler;
  tabIndex?: number;
};

export interface DropdownProps {
  trigger: React.ReactElement<TriggerElementProps>;
  children: React.ReactNode;
  isDropdownOpen: boolean;
  handleTrigger: () => void;
  handleCloseDropdown: () => void;
  dropdownMenuPosition?: "top" | "left" | "right" | "bottom";
}