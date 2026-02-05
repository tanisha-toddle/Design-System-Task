import type { TableRowsWithSearchString } from "../types/components/Table";

export function searchStringBuilder<T>(
    rows : T[],
    searchFields : (keyof T)[]
) : TableRowsWithSearchString<T>[] {

    return rows.map((item) => {

        const concatenatedString = searchFields.reduce((result, colKey ) => result + String(item[colKey]), "");

        return {
            ...item,
            _searchString : normalizeString(concatenatedString)
        }
    })
}

export function searchStringBuilderForObject<T>(
    item : T,
    searchFields : (keyof T)[]
) : TableRowsWithSearchString<T> {

    const concatenatedString = searchFields.reduce((result, colKey ) => result + String(item[colKey]), "");

    return {
        ...item,
        _searchString : normalizeString(concatenatedString)
    }

}

export function normalizeString(textString : string) : string{

    return textString.trim()
                    .replace(/\s+/g, '')
                    .toLowerCase();
}   

