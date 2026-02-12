import { useState } from 'react'
import DropdownMenuItemControllers from './Controllers'
import DropdownMenuItem from '../../components/DropdownMenuItem/DropdownMenuItem'
import type { DropdownMenuItemType } from '../../types/components/DropdownMenuItem'
import type { ControllerProps } from '../../types/components/Controllers'

const DropdownMenuItemController : React.FC<ControllerProps> = ({
    showControls
}) => {

    const [dropdownMenuItemProps , setDropdownMenuItemProps ] = useState<DropdownMenuItemType>({
        id : 'billing',
        label: "Billing",
        startIcon: undefined,
        endIcon : undefined,
        isActive: false,
        isDisabled: false
    })

  return (
    <div className='dropdown-menu-controller-wrapper'>

        <div className='component-wrapper'>
        <DropdownMenuItem
            {...dropdownMenuItemProps}
        />
        </div>

        {

        showControls &&

        <DropdownMenuItemControllers
            componentProps={dropdownMenuItemProps}
            setComponentProps={setDropdownMenuItemProps}
        />

        }

    </div>
  )
}

export default DropdownMenuItemController