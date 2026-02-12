import React from 'react';
import './DropdownMenuItem.css'
import type { DropdownMenuItemType } from '../../types/components/DropdownMenuItem';

const DropdownMenuItem = React.forwardRef<HTMLLIElement, DropdownMenuItemType>((
  { 
    id, 
    label, 
    startIcon, 
    endIcon, 
    isActive = false, 
    isDisabled = false,
    // subMenu,
    className = "",
    onClick,
    ...props
  }, ref
) => {
  return (
    <li 
      key={id}
      ref={ref}
      className={`
        dropdown-menu-item 
        ${className}
        ${isDisabled ? 'disabled' : ''}
        ${isActive ? 'active' : ''}
      `} 
      onClick={isDisabled? undefined : onClick}
      {...props}
    >
      {startIcon && <span>{startIcon}</span>}
      <span className='dropdown-menu-item-label'>{label}</span>
      {endIcon && <span className='endIcon'>{endIcon}</span>}
      {isActive && <span className='activeIcon'>✔</span>}
    </li>
  )
});

export default DropdownMenuItem