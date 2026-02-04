import React from "react";
import type { ControllersProps } from "../../types/components/Controllers";
import type { DropdownProps } from "../../types/components/Dropdown";

const Controllers: React.FC<ControllersProps<DropdownProps>> = ({
  componentProps,
  setComponentProps,
}) => {
  return <div>Controllers</div>;
};

export default Controllers;
