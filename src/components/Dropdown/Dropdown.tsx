import React, {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import "./Dropdown.css";
import ClickAwayEventListener from "../ClickAwayEventListener/ClickAwayEventListener";
import type { DropdownProps } from "../../types/components/Dropdown";
import { createPortal } from "react-dom";
import { dynamicDropdownStyles } from "./style";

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
}) => {
  
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);
  const [coordinates, setCoordinates] = useState<CoordinatesType>({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: 0,
  });
  const portalRoot = document.getElementById("portal-root");

  const handleCoordinates = useEffectEvent(() => {
    const rect = dropdownContainerRef.current?.getBoundingClientRect();

    setCoordinates({
      top: rect?.top ?? 0,
      bottom: rect?.bottom ?? 0,
      left: rect?.left ?? 0,
      right: rect?.right ?? 0,
      width: rect?.width ?? 0,
    });
  });

  useEffect(() => {
    if (isDropdownOpen) {
      handleCoordinates();
    }
  }, [isDropdownOpen]);

  // useEffect(() => {
  //     window.addEventListener("scroll", () => console.log("Scrolling"));
  //     window.addEventListener("resize", () => console.log("Resized"));

  //     return () => {
  //       window.removeEventListener("scroll", () => console.log("Scrolling"));
  //       window.removeEventListener("resize", () => console.log("Resized"));
  //     }
  // },[])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<Element>) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleTrigger();
      } else if (e.key === "Escape") {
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

    tabIndex: trigger.props.tabIndex ?? 0,
  });

  return (
    <ClickAwayEventListener onClickAway={handleCloseDropdown}>
      {/* This node can be a button / anchor tag / icon / show the selected value by user */}
      
      <div className="dropdown-container" ref={dropdownContainerRef}>
        
        {clonedTrigger}

        {isDropdownOpen &&
          portalRoot &&
          createPortal(
            <div className={`dropdown-chidlren`} style={dynamicDropdownStyles(coordinates, dropdownMenuPosition, offset)}>
              {children}
            </div>,
            portalRoot,
          )}

      </div>
      
    </ClickAwayEventListener>
  );
};
export default Dropdown;
