export type BaseColumn<T> = {
    key: keyof T;
    columnName : string;
    entireColumnClassName?: string;
    thElementProps?: React.ThHTMLAttributes<HTMLTableCellElement> 
} 

export type UniqueIdType = {
    id : string | number;
}

export type DropdownItem = {
  id : string,
  displayName : string
}

// Discriminated Union
export type ColumnType<T extends UniqueIdType> = 
    | ( BaseColumn<T> & {
        fieldType : 'custom',
        renderCell: ( value : T[keyof T], row : T , rowIndex : number) => React.ReactNode;
    })
    | ( BaseColumn<T> & { 
        fieldType : 'readonly';
    })
    | ( BaseColumn<T> & {
        fieldType : 'editableText';
        textType: 'text' | 'email' | 'number';
        onEdit : (updatedValue : string | number , rowIndex?: number, colIndex?: number) => void;
    })
    | (BaseColumn<T> & {
        fieldType : 'dropdown';
        dropdownOptions : DropdownItem[];
        onEdit : (updatedValue : string | number , rowIndex?: number, colIndex?: number) => void;
    });

export type TableRowsWithSearchString<T> = T & {
  _searchString : string
}

export interface TableProps<T extends UniqueIdType> extends React.TableHTMLAttributes<HTMLTableElement> {
    rows : T[];
    columns : ColumnType<T>[];
    rowClassName?: string;
    caption?: string;
    showSerialNumber?: boolean;
    enableSearch?: boolean;
    fieldsToSearch?: (keyof T)[];
}

export type TableComponent = <T extends UniqueIdType>(
  props: TableProps<T> & React.RefAttributes<HTMLTableElement>,
) => React.JSX.Element;

