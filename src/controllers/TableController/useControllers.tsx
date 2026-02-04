import React, { useCallback, useState } from "react";
import type { TableProps } from "../../types/components/Table";
import type { SampleTableData } from "./TableController";
import type { ControllersProps } from "../../types/components/Controllers";

const useControllers = ({ 
  componentProps, 
  setComponentProps 
} : ControllersProps<TableProps<SampleTableData>>) => {


  const [ draft , setDraft ] = useState<{
    rows : string,
    columns : string
  }>({
    rows : JSON.stringify(componentProps.rows, null, 2),
    columns : JSON.stringify(componentProps.columns, null, 2)
  });

  const [ jsonError, setJsonError ] = useState<{
    rows : string,
    columns : string
  }>({
    rows : '',
    columns : ''
  })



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

  const handleTextArea = useCallback( async (e: React.ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>) => {
      
      const name  = e.target.name;
      const value = e.target.value;
    
      try {

      const parsedData = JSON.parse(value);

      setComponentProps((prev) => ({
        ...prev,
        [name] : parsedData
      }))

      setJsonError((prev) => ({
        ...prev,
        [name] : ''
      }))

    }
    catch(e){

      console.log(e);
      setJsonError((prev) => ({
        ...prev,
        [name] : "Invalid JSON"
      }))

    }

      setDraft((prev) => ({
        ...prev,
        [name] : value
      }))

    },
    [setDraft, setJsonError, setComponentProps]
  );

  return {
    draft,
    jsonError,
    setComponentProps,
    handleInputChange,
    handleTextArea
  };
};

export default useControllers;
