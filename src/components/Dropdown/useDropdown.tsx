import React, {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import type { DropdownProps } from "../../types/components/Dropdown";
import type { CoordinatesType } from "./Dropdown";
import { getNearestScrollableParent } from "./scrollfunction";

type UseDropdownProps = {
  trigger: DropdownProps["trigger"];
  isDropdownOpen: boolean;
  handleTrigger: () => void;
  handleCloseDropdown: () => void;
  portalRoot?: HTMLElement;
};

const useDropdown = ({
  trigger,
  isDropdownOpen,
  handleTrigger,
  handleCloseDropdown,
  portalRoot,
}: UseDropdownProps) => {
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);

  const [coordinates, setCoordinates] = useState<CoordinatesType>({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: 0,
  });

  const [portalRootElement, setPortalRootElement] =
    useState<HTMLElement | null>(null);

  const handlePortalRootElement = useEffectEvent(
    (portalRoot: HTMLElement | undefined) => {
      if (portalRoot) {
        setPortalRootElement(portalRoot);
      }

      if (typeof window !== "undefined") {
        const el = document.getElementById("portal-root");
        setPortalRootElement(el);
      }
    },
  );

  useEffect(() => {
    handlePortalRootElement(portalRoot);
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

  // Scroll and Resize 
  useEffect(() => {
    if (!isDropdownOpen) return;

    let timeoutId: ReturnType<typeof setTimeout>;

    const handleRecalculate = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => handleCoordinates(), 150);
    }

    const trigger = dropdownContainerRef.current;
    if (!trigger) return;
    const parent = getNearestScrollableParent(trigger);

    parent.addEventListener("scroll", handleRecalculate);
    window.addEventListener("resize", handleRecalculate);

    return () => {
      clearTimeout(timeoutId);
      parent.removeEventListener("scroll", handleRecalculate);
      window.removeEventListener("resize", handleRecalculate);
    };
  }, [isDropdownOpen]);

  return {
    dropdownContainerRef,
    coordinates,
    portalRootElement,
    clonedTrigger,
  };
};

export default useDropdown;
