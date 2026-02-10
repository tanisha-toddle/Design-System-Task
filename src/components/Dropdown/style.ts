import type { DropdownMenuPositionType } from "../../types/components/Dropdown";
import type { CoordinatesType } from "./Dropdown";

export const dynamicDropdownStyles = (
  coordinates: CoordinatesType,
  dropdownMenuPosition: DropdownMenuPositionType,
  offset: number,
): React.CSSProperties => ({
  position: "absolute",
  minWidth: coordinates.width,
  maxWidth: "fit-content",

  ...(dropdownMenuPosition === "top" && {
    top: coordinates.top - offset,
    left: coordinates.left,
    transform: "translateY(-100%)",
  }),

  ...(dropdownMenuPosition === "bottom" && {
    top: coordinates.bottom + offset,
    left: coordinates.left,
  }),

  ...(dropdownMenuPosition === "left" && {
    transform: "translateX(-100%)",
    top: coordinates.top,
    left: coordinates.left - offset,
  }),

  ...(dropdownMenuPosition === "right" && {
    top: coordinates.top,
    left: coordinates.right + offset,
  }),
});
