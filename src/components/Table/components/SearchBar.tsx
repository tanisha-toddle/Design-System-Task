import React, { useEffect, useState } from 'react'
import type { TableRowsWithSearchString } from '../../../types/components/Table';
import { normalizeString } from '../../../utils/searchStringBuilder';

type SearchBarProps<T> = {
    initialRowsData : TableRowsWithSearchString<T>[]
    setRows : React.Dispatch<React.SetStateAction<T[]>>
}

function SearchBar<T, >({
    initialRowsData,
    setRows
} : SearchBarProps<T>) {

    const [searchInput, setSearchInput ] = useState("");

    useEffect(() => {

        const timerId = setTimeout(() =>  setRows(initialRowsData.filter((item) => item?._searchString.includes(normalizeString(searchInput))))
        , 300);

        return () => clearTimeout(timerId);

    },[searchInput, setRows, initialRowsData])

  return (
        <input
            type='text'
            name='search'
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder='Search...'
            className='table-search'
            />
  )
}

export default SearchBar