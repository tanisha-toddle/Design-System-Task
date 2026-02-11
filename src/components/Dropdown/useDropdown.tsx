import React, { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import type { DropdownProps } from "../../types/components/Dropdown";
import type { CoordinatesType } from "./Dropdown";

type UseDropdownProps = {
  trigger: DropdownProps["trigger"];
  isDropdownOpen: boolean;
  handleTrigger: () => void;
  handleCloseDropdown: () => void;
  portalRoot?: HTMLElement;
};

const useDropdown = ({ trigger, isDropdownOpen, handleTrigger, handleCloseDropdown, portalRoot } : UseDropdownProps) => {

  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);

  const [coordinates, setCoordinates] = useState<CoordinatesType>({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: 0,
  });

  const portalRootElement = useMemo(() => {
    return portalRoot ?? document.getElementById("portal-root");
  }, [portalRoot]);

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
  

  return {
    dropdownContainerRef,
    coordinates,
    portalRootElement,
    clonedTrigger
  }
};

export default useDropdown;
