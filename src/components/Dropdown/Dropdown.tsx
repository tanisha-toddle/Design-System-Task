import React, {
  useMemo
} from "react";
import { createPortal } from "react-dom";
import type { DropdownProps } from "../../types/components/Dropdown";
import ClickAwayEventListener from "../ClickAwayEventListener/ClickAwayEventListener";
import "./Dropdown.css";
import { dynamicDropdownStyles } from "./style";
import useDropdown from "./useDropdown";

export type CoordinatesType = {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
};

const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  children,
  isDropdownOpen,
  handleCloseDropdown,
  handleTrigger,
  dropdownMenuPosition = "bottom",
  offset = 2,
  usePortal = false,
  portalRoot,
}) => {
  
  const {dropdownContainerRef, coordinates, portalRootElement, clonedTrigger } = useDropdown({
    trigger, isDropdownOpen, handleCloseDropdown, handleTrigger, portalRoot
  });

  const dropdownMenu = useMemo(() => {
    return (
      <div
        className={`dropdown-chidlren`}
        style={dynamicDropdownStyles(coordinates, dropdownMenuPosition, offset)}
      >
        {children}
      </div>
    );
  }, [coordinates, dropdownMenuPosition, offset, children]);

  return (
    <ClickAwayEventListener onClickAway={handleCloseDropdown}>
      {/* This node can be a button / anchor tag / icon / show the selected value by user */}

      <div className="dropdown-container" ref={dropdownContainerRef}>
        {clonedTrigger}

        {isDropdownOpen &&
          (usePortal && portalRootElement
            ? createPortal(dropdownMenu, portalRootElement)
            : dropdownMenu)}
      </div>
    </ClickAwayEventListener>
  );
};
export default Dropdown;
