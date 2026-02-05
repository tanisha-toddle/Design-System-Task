import React, { useCallback, useState } from "react";
import type {
  TableComponent,
  TableProps,
  TableRowsWithSearchString,
  UniqueIdType,
} from "../../types/components/Table";
import "./Table.css";
import EditableTextField from "./components/EditableTextField";
import DropdownField from "./components/DropdownField";
import { searchStringBuilder, searchStringBuilderForObject } from "../../utils/searchStringBuilder";
import SearchBar from "./components/SearchBar";

const TableInner = <T extends UniqueIdType>(
  {
    rows: initialRowsData,
    columns,
    rowClassName = "",
    caption = "",
    showSerialNumber = false,
    className = "",
    enableSearch = false,
    fieldsToSearch = [],
    ...tableProps
  }: TableProps<T>,
  ref: React.ForwardedRef<HTMLTableElement>,
  
) => {

  const [rows, setRows] = useState<T[]>(initialRowsData);
  const [searchData, setSearchData] = useState<TableRowsWithSearchString<T>[]>(searchStringBuilder(initialRowsData, fieldsToSearch));

  const handleInputChange = useCallback(
    (rowId: string | number, colKey: string, updatedValue: string | number) => {
      setRows((prev) =>
        prev.map((item) =>
          item.id === rowId ? { ...item, [colKey]: updatedValue } : item,
        ),
      );

      setSearchData((prev) => prev.map((item) => {
        if(item.id === rowId){
          const updatedItem = {...item, [colKey]: updatedValue};
          return searchStringBuilderForObject(updatedItem, fieldsToSearch);
        }
        return item;
      }))
    },
    [setRows, setSearchData, fieldsToSearch],
  );

  return (
    <>
      {enableSearch && (
        <SearchBar
          initialRowsData={searchData}
          setRows={setRows}
        />
      )}

      <div className="table-wrapper">

        <table ref={ref} className={`${className} table`} {...tableProps}>

          <caption className="table-caption">{caption}</caption>

          <colgroup>
            {showSerialNumber && <col />}

            {columns.map((item) => (
              <col
                key={item.key as string}
                className={` ${item.entireColumnClassName ?? ""}`}
              />
            ))}
          </colgroup>

          {/* Columns */}
          <thead className="table-head">

            <tr className={` table-row ${rowClassName}`}>
              {showSerialNumber && <th key={"serial-number"}>#</th>}

              {columns.map(({ key, columnName, thElementProps }) => (
                <th key={key as string} {...thElementProps}>
                  {columnName}
                </th>
              ))}
            </tr>

          </thead>

          {/* Rows */}
          <tbody className="table-body">
            
            {rows.length === 0 && (
              <div className="table-no-data"> No Such Rows Found !</div>
            )}

            {rows.map((rowItem, index) => (
              <tr key={index} className={`table-row ${rowClassName}`}>
                {showSerialNumber && (
                  <td className="table-cell">{index + 1}</td>
                )}

                {columns.map((col, colIndex) => (
                  <td
                    key={`${col.key as string}${index}`}
                    className="table-cell"
                  >
                    <>
                      {col.fieldType === "custom" && (
                        <>{col.renderCell(rowItem[col.key], rowItem, index)}</>
                      )}

                      {col.fieldType === "readonly" && (
                        <>{String(rowItem[col.key])}</>
                      )}

                      {col.fieldType === "editableText" && (
                        <EditableTextField
                          value={String(rowItem[col.key])}
                          textType={col.textType}
                          onEdit={() =>
                            col.onEdit(
                              String(rowItem[col.key]),
                              index,
                              colIndex,
                            )
                          }
                          handleInputChange={(
                            e: React.ChangeEvent<HTMLInputElement>,
                          ) =>
                            handleInputChange(
                              rowItem.id,
                              col.key as string,
                              e.target.value,
                            )
                          }
                        />
                      )}

                      {col.fieldType === "dropdown" && (
                        <DropdownField
                          selectedValue={String(rowItem[col.key])}
                          options={col.dropdownOptions}
                          onChangeHandler={(e) => {
                            handleInputChange(
                              rowItem.id,
                              col.key as string,
                              e.target.value,
                            );
                            col.onEdit(e.target.value, index, colIndex);
                          }}
                        />
                      )}
                    </>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

const Table = React.forwardRef(TableInner) as unknown as TableComponent;

export default Table;