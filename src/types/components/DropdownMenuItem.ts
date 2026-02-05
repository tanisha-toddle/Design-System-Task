export interface DropdownMenuItemType extends React.LiHTMLAttributes<HTMLLIElement>  {
    id : string;
    label : string;
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    isActive?: boolean;
    isDisabled?: boolean;
    subMenu?: DropdownMenuItemType[]; 
}