import React, {
  useCallback,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type {
  DropdownMenuPositionType,
  DropdownProps,
} from "../../types/components/Dropdown";
import type { CoordinatesType } from "./Dropdown";
import { getNearestScrollableParent } from "../../utils/getNearestScrollableParent";

type UseDropdownProps = {
  trigger: DropdownProps["trigger"];
  isDropdownOpen: boolean;
  handleTrigger: () => void;
  handleCloseDropdown: () => void;
  portalRoot?: HTMLElement;
  dropdownMenuPosition: DropdownMenuPositionType;
};

const useDropdown = ({
  trigger,
  isDropdownOpen,
  handleTrigger,
  handleCloseDropdown,
  portalRoot,
  dropdownMenuPosition,
}: UseDropdownProps) => {
  const dropdownContainerRef = useRef<HTMLDivElement | null>(null);
  const dropdownMenuRef = useRef<HTMLDivElement | null>(null);

  const [coordinates, setCoordinates] = useState<CoordinatesType>({
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    width: 0,
  });

  const [computedPosition, setComputedPosition] =
    useState(dropdownMenuPosition);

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
    };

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

  const autoFlipDropdown = useEffectEvent((isDropdownOpen : boolean, dropdownMenuPosition: DropdownMenuPositionType) => {
      
    if (!isDropdownOpen) return;

      const triggerEl = dropdownContainerRef.current;
      const dropdownMenuEl = dropdownMenuRef.current;

      if (!triggerEl || !dropdownMenuEl) return;

      const triggerRect = triggerEl.getBoundingClientRect();
      const dropdownMenuRect = dropdownMenuEl.getBoundingClientRect();
      const vh = window.innerHeight;
      const vw = window.innerWidth;

      const spaceBelow = vh - triggerRect.bottom;
      const spaceAbove = triggerRect.top;
      const spaceLeft = triggerRect.left;
      const spaceRight = vw - triggerRect.right;

      const dropdownMenuHeight = dropdownMenuRect.height;
      const dropdownMenuWidth = dropdownMenuRect.width;

      let finalPosition = dropdownMenuPosition;

      switch (dropdownMenuPosition) {
        case "bottom":
          if (
            spaceBelow < dropdownMenuHeight &&
            spaceAbove > dropdownMenuHeight
          ) {
            finalPosition = "top";
          }
          break;

        case "top":
          if (
            spaceAbove < dropdownMenuHeight &&
            spaceBelow > dropdownMenuHeight
          ) {
            finalPosition = "bottom";
          }
          break;

        case "left":
          if (spaceLeft < dropdownMenuWidth && spaceRight > dropdownMenuWidth) {
            finalPosition = "right";
          }
          break;

        case "right":
          if (spaceRight < dropdownMenuWidth && spaceLeft > dropdownMenuWidth) {
            finalPosition = "left";
          }
          break;
      }
      setComputedPosition(finalPosition);
    },
  );

  useLayoutEffect(() => {
    autoFlipDropdown(isDropdownOpen, dropdownMenuPosition);
  }, [isDropdownOpen, dropdownMenuPosition, coordinates]);


  return {
    dropdownContainerRef,
    dropdownMenuRef,
    coordinates,
    portalRootElement,
    clonedTrigger,
    computedPosition,
  };
};

export default useDropdown;
