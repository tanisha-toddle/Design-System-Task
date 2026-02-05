import React, { useCallback } from 'react'

type EditableTextFieldProps = {
    value : string | number,
    textType : "text" | "number" | "email",
    onEdit : () => void,
    handleInputChange : ( e : React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void,
}

const EditableTextField : React.FC<EditableTextFieldProps> = ({
    value,
    textType,
    onEdit,
    handleInputChange
}) => {

    const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {

        if(e.key === "Enter"){
            e.preventDefault();
            onEdit();
        }
    },[onEdit]);

  return (
        <input 
            className='table-editable-text-field'
            style={{ all : "inherit"}}
            type={textType}
            value={value}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
        />
  )
}

export default EditableTextField
