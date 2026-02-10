import React, { useCallback } from "react";
import "./Dropdown.css";
import ClickAwayEventListener from "../ClickAwayEventListener/ClickAwayEventListener";
import type { DropdownProps } from "../../types/components/Dropdown";

const Dropdown : React.FC<DropdownProps> =
  (
    { trigger, children, isDropdownOpen, handleCloseDropdown, handleTrigger, dropdownMenuPosition = "bottom" },
  ) => {


    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<Element>) => {
        
        if (e.key === "Enter") {
          e.preventDefault();
          handleTrigger();
        } 
        else if (e.key === "Escape") {
          e.preventDefault();
          handleCloseDropdown();
        }

      },
      [handleTrigger, handleCloseDropdown],
    );


    const clonedTrigger = React.cloneElement(trigger, {
      
      onClick: (e: React.MouseEvent) => {
        trigger.props.onClick?.(e);
        handleTrigger();
      },

      onKeyDown: (e: React.KeyboardEvent) => {
        trigger.props.onKeyDown?.(e);
        handleKeyDown(e);
      },

      tabIndex : trigger.props.tabIndex ?? 0,

    });


    return (
      <ClickAwayEventListener onClickAway={handleCloseDropdown} className="dropdown-container">
        
        {/* This node can be a button / anchor tag / icon / show the selected value by user */}

        {clonedTrigger}

        {isDropdownOpen && <div className={`dropdown-chidlren ${dropdownMenuPosition}`}>{children}</div>}

      </ClickAwayEventListener>
    );
  };
export default Dropdown;
