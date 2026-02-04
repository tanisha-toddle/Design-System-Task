import React, { useCallback } from "react";
import type { TableProps } from "../../types/components/Table";
import type { SampleTableData } from "./TableController";

const useControllers = (setComponentProps : React.Dispatch<React.SetStateAction<TableProps<SampleTableData>>>) => {


  const handleInputChange = useCallback(
    (
      e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
    ) => {

      const name = e.target.name;
      const value = e.target.value;

      if (name === "showSerialNumber") {
        setComponentProps((prev) => ({
          ...prev,
          showSerialNumber: !prev.showSerialNumber,
        }));
        return;
      }

      setComponentProps((prev) => ({
        ...prev,
        [name]: value,
      }));
    },
    [setComponentProps],
  );

  const handleTextArea = useCallback((e: React.ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>) => {
      
    const name = e.target.name;
    const value = e.target.value;

      setComponentProps((prev) => ({
        ...prev,
        [name]: JSON.parse(value),
      }));
    },
    [setComponentProps],
  );

  return {
    handleInputChange,
    handleTextArea
  };
};

export default useControllers;
