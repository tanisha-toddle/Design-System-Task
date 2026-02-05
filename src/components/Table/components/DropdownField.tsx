import React from 'react'
import type { DropdownItem } from '../../../types/components/Table'

type DropdownFieldProps = {
  selectedValue : string,
  options : DropdownItem[],
  onChangeHandler : (e : React.ChangeEvent<HTMLSelectElement, HTMLSelectElement> ) => void;
}

const DropdownField : React.FC<DropdownFieldProps> = ({ selectedValue, options, onChangeHandler}) => {
  
  return (
    <select value={selectedValue} className='table-dropdown-field' onChange={onChangeHandler}>
        {
          options.map((item) => (<option key={item.id} value={item.id}>{item.displayName}</option>))
        }
    </select>

  )
}

export default DropdownField