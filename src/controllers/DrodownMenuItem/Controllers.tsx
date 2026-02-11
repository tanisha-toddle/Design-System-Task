import React, { useCallback } from 'react'
import type { DropdownMenuItemType } from '../../types/components/DropdownMenuItem'
import './DropdownMenuItemController.css'
import type { ControllersProps } from '../../types/components/Controllers';

const DropdownMenuItemControllers : React.FC<ControllersProps<DropdownMenuItemType>> = ({
    componentProps,
    setComponentProps
}) => {


    const handleLabelUpdate = useCallback((e : React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {

        setComponentProps((prev) => ({
            ...prev,
            [e.target.name] : [e.target.value]
        }));

    },[setComponentProps]);

    const handleAddIcon = useCallback((type : 'startIcon' | 'endIcon') => {

        setComponentProps((prev) => ({...prev, 
            [type] : prev?.[type] ? undefined :  "💳"
        }))

    },[setComponentProps]);

    const handleToggleState = useCallback((key : 'isActive' | 'isDisabled') => {

        setComponentProps((prev) => ({
            ...prev,
            [key] : !prev[key]
        }))

    },[setComponentProps])


  return (
    <div className='controller-container dropdown-menu-controller'>

        <div className='controller-heading'>Controllers</div>

        <div className='controller-input-container'>
            <label htmlFor='label'>Label</label>
            <input type='text' name='label' id='label' value={componentProps.label} onChange={handleLabelUpdate}/>
        </div>
        
        <div className='controller-input-container'>
            <label htmlFor='startIcon'>Start Icon</label>

            <button onClick={() => handleAddIcon("startIcon")} name='startIcon' id='startIcon'>
                { componentProps.startIcon ? "Remove Icon" : "Add Icon"}
            </button>
        </div>

        <div className='controller-input-container'>
            <label htmlFor='endIcon'>End Icon</label>

            <button onClick={() => handleAddIcon("endIcon")} name='endIcon' id='endIcon'>
                { componentProps.endIcon ? "Remove Icon" : "Add Icon"}
            </button>
        </div>

        <div className='controller-checkbox-container'>
            <input type='checkbox' name='isActive' id='isActive' checked={componentProps.isActive} onChange={() => handleToggleState("isActive")} /> 
            <label htmlFor='isActive'>isActive</label>
        </div>

        <div className='controller-checkbox-container'>
             <input type='checkbox' name='isDisabled' id='isDisabled' checked={componentProps.isDisabled} onChange={() => handleToggleState("isDisabled")} /> 
            <label htmlFor='isDisabled'>isDisabled</label>
        </div>
    </div>
  )
}

export default DropdownMenuItemControllers