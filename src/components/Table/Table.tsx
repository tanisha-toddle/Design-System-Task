import React, { useCallback, useState } from "react";
import {
  type SortComparator,
  type SortStateType,
  type TableComponent,
  type TableProps,
  type TableRowsWithSearchString,
  type UniqueIdType,
} from "../../types/components/Table";
import "./Table.css";
import EditableTextField from "./components/EditableTextField";
import DropdownField from "./components/DropdownField";
import { searchStringBuilder, searchStringBuilderForObject } from "../../utils/searchStringBuilder";
import SearchBar from "./components/SearchBar";
import { stableSortJSONData } from "../../utils/sortRows";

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
    defaultSortOrder = {
      columnKey : "id",
      sortOrder : "asc"
    },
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


  // Sorting Logic 
  const [sortState, setSortState] = useState<SortStateType<T>>(defaultSortOrder);

  const handleSort = useCallback((
    colKey : keyof T,
    sortComparator?: SortComparator<T[keyof T]>
  ) => {

    if(sortState?.columnKey === colKey && sortState?.sortOrder === "asc"){

        setRows(stableSortJSONData(colKey, rows, "desc", sortComparator));
        setSortState({
          columnKey : colKey,
          sortOrder : "desc"
        })
    } 
    else if (sortState?.columnKey === colKey && sortState?.sortOrder === "desc") {

      const sortComparator = columns.find((item) => item.key === defaultSortOrder.columnKey)?.sortComparator;

      setRows(stableSortJSONData(defaultSortOrder.columnKey, rows, defaultSortOrder.sortOrder, sortComparator))
      setSortState(defaultSortOrder);
    } 
    else {

      setRows(stableSortJSONData(colKey, rows, "asc", sortComparator));
      setSortState({
          columnKey : colKey,
          sortOrder : "asc"
        })

    }

  },[rows, setRows, setSortState, sortState, defaultSortOrder, columns]); 

  return (
    <>
    <div className="table-toolbar">
        {enableSearch && (
          <SearchBar
            initialRowsData={searchData}
            setRows={setRows}
          />
        )}
        <div className="table-total-rows-text">
          {rows.length} Rows
        </div>
      </div>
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
              {showSerialNumber && 
                <th key={"serial-number"}>
                  #
                </th>
              }

              {columns.map(({ key, columnName, thElementProps, enableSorting = true, sortComparator }) => {
                
                const {onClick , ...restthElementProps} = thElementProps ?? {};

                return (
                <th 
                  key={key as string} 
                  {...restthElementProps} 
                  onClick={(e) => { onClick?.(e); if(enableSorting) handleSort(key, sortComparator);}}
                >
                  {columnName} 
                  {
                    enableSorting && sortState.columnKey === key && 
                    (
                      sortState.sortOrder === "asc" && " ↑"|| 
                      sortState.sortOrder === "desc" && " ↓"
                    )
                  }
                </th>
              )})}
            </tr>

          </thead>

          {/* Rows */}
          <tbody className="table-body">
            
            {rows.length === 0 && (
              <tr>
                <td className="table-no-data" colSpan={showSerialNumber ? columns.length + 1 : columns.length}> No Such Rows Found !</td>
              </tr>
            )}

            {rows.map((rowItem, index) => (
              <tr key={rowItem.id} className={`table-row ${rowClassName}`}>
                {showSerialNumber && (
                  <td className="table-cell">{index + 1}</td>
                )}

                {columns.map((col, colIndex) => (
                  <td
                    key={`${col.key as string}${index}`}
                    className="table-cell"
                    title={String(rowItem[col.key])}
                  >
                    <>
                      {/* {col.fieldType === "custom" && (
                        <>{col?.renderCell(rowItem[col.key], rowItem, index)}</>
                      )} */}

                      {col.fieldType === "readonly" && (
                        <div className="table-readonly-field">{String(rowItem[col.key])}</div>
                      )}

                      {col.fieldType === "editableText" && (
                        <EditableTextField
                          value={String(rowItem[col.key])}
                          textType={col.textType}
                          onEdit={() =>
                            col.onEdit(
                              col.key,
                              String(rowItem[col.key]),
                              rowItem,
                              index,
                              colIndex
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
                            col.onEdit(col.key, e.target.value,rowItem, index,  colIndex);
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
 
