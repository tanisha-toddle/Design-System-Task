import React from "react";
import type { ControllersProps } from "../../types/components/Controllers";
import type { DropdownControllerProps } from "./DropdownController";

const DropdownControllers: React.FC<
  ControllersProps<DropdownControllerProps>
> = ({ componentProps, setComponentProps }) => {
  return (
    <div className="controller-container">
      <h2 className="controller-heading">Controllers</h2>

      <div className="controller-radio-button-container">
        <label htmlFor="trigger" className="controller-label">
          Trigger ( Choose a type of node ) :{" "}
        </label>

        <div className="controller-radio-button">
          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="trigger"
              id="trigger-button"
              checked={componentProps.trigger === "button"}
              onChange={() =>
                setComponentProps((prev) => ({ ...prev, trigger: "button" }))
              }
            />
            <label htmlFor="trigger-button">Button</label>
          </div>

          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="trigger"
              id="trigger-div"
              checked={componentProps.trigger === "div"}
              onChange={() =>
                setComponentProps((prev) => ({ ...prev, trigger: "div" }))
              }
            />
            <label htmlFor="trigger-div">Div</label>
          </div>

          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="trigger"
              id="trigger-image"
              checked={componentProps.trigger === "image"}
              onChange={() =>
                setComponentProps((prev) => ({ ...prev, trigger: "image" }))
              }
            />
            <label htmlFor="trigger-image">Image</label>
          </div>
        </div>
      </div>

      <div className="controller-radio-button-container">
        <label htmlFor="dropdownMenuPosition" className="controller-label">
          Dropdown Menu Position:{" "}
        </label>

        <div className="controller-radio-button">
          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="dropdownMenuPosition"
              id="position-top"
              checked={componentProps.dropdownMenuPosition === "top"}
              onChange={() =>
                setComponentProps((prev) => ({
                  ...prev,
                  dropdownMenuPosition: "top",
                }))
              }
            />
            <label htmlFor="position-top">Top</label>
          </div>

          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="dropdownMenuPosition"
              id="position-bottom"
              checked={componentProps.dropdownMenuPosition === "bottom"}
              onChange={() =>
                setComponentProps((prev) => ({
                  ...prev,
                  dropdownMenuPosition: "bottom",
                }))
              }
            />
            <label htmlFor="position-bottom">Bottom</label>
          </div>

          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="dropdownMenuPosition"
              id="position-left"
              checked={componentProps.dropdownMenuPosition === "left"}
              onChange={() =>
                setComponentProps((prev) => ({
                  ...prev,
                  dropdownMenuPosition: "left",
                }))
              }
            />
            <label htmlFor="position-left">Left</label>
          </div>

          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="dropdownMenuPosition"
              id="position-right"
              checked={componentProps.dropdownMenuPosition === "right"}
              onChange={() =>
                setComponentProps((prev) => ({
                  ...prev,
                  dropdownMenuPosition: "right",
                }))
              }
            />
            <label htmlFor="position-right">Right</label>
          </div>
        </div>

        <div></div>
      </div>

      <div className="controller-input-container">
        <label htmlFor="offset">Offset</label>

        <input
          type="number"
          id="offset"
          name="offset"
          min={0}
          value={componentProps.offset}
          onChange={(e) =>
            setComponentProps((prev) => ({
              ...prev,
              offset: Number(e.target.value),
            }))
          }
        />
      </div>

      <div className="controller-checkbox-container">
        <input
          type="checkbox"
          name="isDropdownOpen"
          id="isDropdownOpen"
          checked={componentProps.isDropdownOpen}
          onClick={(e) => e.stopPropagation()}
          onChange={() =>
            setComponentProps((prev) => ({
              ...prev,
              isDropdownOpen: !prev.isDropdownOpen,
            }))
          }
        />
        <label htmlFor="isDropdownOpen" onClick={(e) => e.stopPropagation()}>isDropdownOpen</label>
      </div>

      <div className="controller-checkbox-container">
        <input
          type="checkbox"
          name="usePortal"
          id="usePortal"
          checked={componentProps.usePortal}
          onChange={() =>
            setComponentProps((prev) => ({
              ...prev,
              usePortal: !prev.usePortal,
            }))
          }
        />
        <label htmlFor="usePortal">usePortal</label>
      </div>

      {/* <div className="controller-radio-button-container">
        <label htmlFor="portalRoot" className="controller-label">
          Portal Root :{" "}
        </label>

        <div className="controller-radio-button">
          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="portalRoot"
              id="portalRoot-root"
              checked={componentProps.portalRoot === "portal-root"}
              onChange={() =>
                setComponentProps((prev) => ({
                  ...prev,
                  portalRoot: "portal-root",
                }))
              }
            />
            <label htmlFor="portalRoot-root">Portal Root</label>
          </div>

          <div className="controller-checkbox-container">
            <input
              type="radio"
              name="portalRoot"
              id="portalRoot-container"
              checked={componentProps.portalRoot === "container"}
              onChange={() =>
                setComponentProps((prev) => ({
                  ...prev,
                  portalRoot: "container",
                }))
              }
            />
            <label htmlFor="portalRoot-container">Div</label>
          </div>
        </div>
      </div> */}

      <p className="controller-info-text">
        Some Dropdown props are intentionally not exposed in this controller.
        Props such as <code>children</code>, <code>handleTrigger</code>, <code>handleCloseDropdown</code>, and the actual <code>trigger</code> element require functional logic or JSX structure.
      </p>
    </div>
  );
};

export default DropdownControllers;

