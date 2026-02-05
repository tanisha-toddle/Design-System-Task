import React from "react";
import type { TableComponent, TableProps } from "../../types/components/Table";
import './Table.css'

const TableInner = <T,>(
  {
    rows,
    columns,
    rowClassName = '',
    caption = '',
    showSerialNumber = false,
    className = '',
    ...tableProps
  }: TableProps<T>,
  ref: React.ForwardedRef<HTMLTableElement>,
) => {

  return (
    <table 
      ref={ref} 
      className={`${className} table`}
      {...tableProps} >

      <caption className="table-caption">{caption}</caption>

      <colgroup>
        {
          showSerialNumber && 
          <col 
          />
        }
        {columns.map((item) => (
          <col
            key={item.key as string}
            className={` ${item.entireColumnClassName ?? ''}`}
          />
        ))}
      </colgroup>
      
      {/* Columns */}
      <thead className="table-head">
        <tr className={` table-row ${rowClassName}`}>

          {showSerialNumber && <th key={"serial-number"}>Serial Number</th>}

          {columns.map(({ key, columnName, thElementProps }) => (
            
            <th key={key as string} {...thElementProps}>
              {columnName}
            </th>

          ))}

        </tr>
      </thead>

      {/* Rows */}
      <tbody className="table-body">
        {
          rows.map((rowItem, index) => (
            <tr 
              key={index}
              className={`table-row ${rowClassName}`}
            >
              {
                showSerialNumber &&
                <td className="table-cell" >{index + 1}</td>
              }
              {
                columns.map((col) => (
                  <td key={`${col.key as string}${index}`} className="table-cell" >
                    {
                      col?.renderCell ? 
                      <>
                        {col.renderCell(rowItem[col.key], rowItem, index)}
                      </>
                      : String(rowItem[col.key])
                    }
                  </td>
                ))
              }
            </tr>
          ))
        }
      </tbody>
    </table>
  );
};

const Table = React.forwardRef(TableInner) as unknown as TableComponent;

export default Table;
