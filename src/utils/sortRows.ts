import type { SortComparator } from "../types/components/Table";

export function stableSortJSONData<T> ( 
    colKey : keyof T,
    rows : T[],
    sortOrder : 'asc' | 'desc',
    sortComparator?: SortComparator<T[keyof T]>
) : T[] {

    return rows.map((row, index) => ({ row, index}))
               .sort((a, b) => {

                const valueA = a.row[colKey];
                const valueB = b.row[colKey];

                const results = sortComparator ? 
                                sortComparator(valueA, valueB, sortOrder) : 
                                compareValues(valueA, valueB, sortOrder);

                return results !== 0 ? results : a.index - b.index;

               })
               .map(({row}) => row);
}

export function compareValues ( a : unknown, b : unknown, sortOrder : 'asc' | 'desc') :  number{

    // null or undefined 
    if (a == null && b == null) return 0;
    if (a == null) return 1;
    if (b == null) return -1;

    // numbers
    if(typeof a === "number" && typeof b === "number"){
        return sortOrder === "asc" ? a - b : b - a;
    }

    // strings
    if(typeof a === "string" && typeof b === "string"){
        return sortOrder === "asc" ? a.localeCompare(b) : b.localeCompare(a)
    }

    // boolean value
    if (typeof a === "boolean" && typeof b === "boolean") {
        return sortOrder === "asc" ? Number(a) - Number(b) : Number(b) - Number(a);
    }

    // Fallback 
    return sortOrder === "asc" ? String(a).localeCompare(String(b)) : String(b).localeCompare(String(a));

}



