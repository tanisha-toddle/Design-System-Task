import { useCallback, useMemo, useState } from "react";
import Dropdown from "../../components/Dropdown/Dropdown";
import "./DropdownController.css";
import { dropdownMenuItems } from "./DropdownMenuItemsConfig";
import DropdownMenuItem from "../../components/DropdownMenuItem/DropdownMenuItem";
import type { ControllerProps } from "../../types/components/Controllers";

const DropdownController : React.FC<ControllerProps> = ({ showControls }) => {

  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedItem, setSelectedItem] = useState<string>('');
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  const handleItemClick = useCallback((id : string) => {

      if(id === "showSidebar"){
        setIsSidebarVisible((prev) => !prev);
      }

      setSelectedItem(id);
      setOpenDropdown(false);

  },[setSelectedItem, setOpenDropdown]);

  const list = useMemo(() => dropdownMenuItems(isSidebarVisible), [isSidebarVisible]);

  return (
    <div>
      {selectedItem}
      {showControls}
     
      <Dropdown

        isDropdownOpen={openDropdown}
        handleTrigger={() => setOpenDropdown((prev) => !prev)}
        handleCloseDropdown={() => setOpenDropdown(false)}
        trigger={<button className="dropdown-trigger-button">Dropdown Menu </button>}

       
      >
         
          <ul className="dropdown-menu">
            
            {list.map((item) => (
              <DropdownMenuItem 
                  key={item.id} 
                  {...item} 
                  onClick={() => handleItemClick(item.id)}
                  />
            ))}

          </ul>
      
      </Dropdown>
    </div>
  );
};

export default DropdownController;
