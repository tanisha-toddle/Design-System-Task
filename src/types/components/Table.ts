export type BaseColumn<T> = {
    key: keyof T;
    columnName : string;
    renderCell?: ( value : T[keyof T], row : T , rowIndex : number) => React.ReactNode;
    entireColumnClassName?: string;
    thElementProps?: React.ThHTMLAttributes<HTMLTableCellElement> 
} 

export type UniqueIdType = {
    id : string | number;
}

// Discriminated Union
export type ColumnType<T extends UniqueIdType> = 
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
        dropdownOptions : {
            id : string;
            displayName : string;
        }[];
    });

export interface TableProps<T extends UniqueIdType> extends React.TableHTMLAttributes<HTMLTableElement> {
    rows : T[];
    columns : ColumnType<T>[];
    rowClassName?: string;
    caption?: string;
    showSerialNumber?: boolean;
}

export type TableComponent = <T extends UniqueIdType>(
  props: TableProps<T> & React.RefAttributes<HTMLTableElement>,
) => React.JSX.Element;


// for implementing dropdown change it to id and displayname
