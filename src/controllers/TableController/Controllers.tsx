import React from "react";
import type { ControllersProps } from "../../types/components/Controllers";
import type { TableProps } from "../../types/components/Table";
import type { SampleTableData } from "./TableController";
import useControllers from "./useControllers";

const Controllers: React.FC<ControllersProps<TableProps<SampleTableData>>> = ({
  componentProps,
  setComponentProps,
}) => {

  const { handleInputChange, handleTextArea } = useControllers(setComponentProps);

  return (
    <div className="controller-container">

      <h2 className="controller-heading">Controllers</h2>

      <div className="controller-input-container">

        <label htmlFor="caption">Caption</label>

        <input
          type="text"
          name="caption"
          id="caption"
          value={componentProps.caption}
          onChange={handleInputChange}
        />

      </div>

      <div className="controller-input-container">

        <label htmlFor="rowClassName">Row ClassName</label>

        <input
          type="text"
          name="rowClassName"
          id="rowClassName"
          value={componentProps.rowClassName}
          onChange={handleInputChange}
          placeholder="Sample class name 'dark'"
        />

      </div>

      <div className="controller-checkbox-container">

        <input
          type="checkbox"
          id="showSerialNumber"
          name="showSerialNumber"
          checked={componentProps.showSerialNumber}
          onChange={handleInputChange}
        />

        <label htmlFor="showSerialNumber">Show Serial Number</label>

      </div>

      <div className="controller-textarea">

        <label htmlFor="columns">Columns</label>

        <textarea
          name="columns"
          id="columns"
          rows={10}
          onChange={handleTextArea}
        >
          {JSON.stringify(componentProps.columns, null, 4)}
        </textarea>

      </div>

      <div className="controller-textarea">

        <label htmlFor="rows">Rows</label>

        <textarea 
          name="rows" 
          id="rows" 
          rows={10} 
          onChange={handleTextArea}
        >
          {JSON.stringify(componentProps.rows, null, 2)}
        </textarea>

      </div>
    </div>
  );
};

export default Controllers;
