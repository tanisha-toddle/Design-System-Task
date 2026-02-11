import { useCallback, useMemo, useRef, useState } from "react";
import Dropdown from "../../components/Dropdown/Dropdown";
import "./DropdownController.css";
import { dropdownMenuItems } from "./DropdownMenuItemsConfig";
import DropdownMenuItem from "../../components/DropdownMenuItem/DropdownMenuItem";
import type { ControllerProps } from "../../types/components/Controllers";
import DropdownControllers from "./Controllers";
import {
  type DropdownMenuPositionType,
} from "../../types/components/Dropdown";

export type DropdownControllerProps = {
  trigger: "button" | "div" | "image";
  isDropdownOpen: boolean;
  dropdownMenuPosition: DropdownMenuPositionType;
  offset: number;
  usePortal: boolean;
  portalRoot: "container" | "portal-root";
};

const DropdownController: React.FC<ControllerProps> = ({ showControls }) => {

  const [selectedItem, setSelectedItem] = useState<string>("");
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [componentProps, setComponentProps] = useState<DropdownControllerProps>(
    {
      trigger: "button",
      isDropdownOpen: false,
      dropdownMenuPosition: "bottom",
      offset: 2,
      usePortal: true,
      portalRoot: "portal-root",
    },
  );

  const handleItemClick = useCallback(
    (id: string) => {
      if (id === "showSidebar") {
        setIsSidebarVisible((prev) => !prev);
      }

      setSelectedItem(id);
      // setOpenDropdown(false);
    },
    [setSelectedItem],
  );

  const list = useMemo(
    () => dropdownMenuItems(isSidebarVisible),
    [isSidebarVisible],
  );

  const getTrigger = useCallback((triggerType : "button" | "image" | "div") => {

      if(triggerType === "button"){
        return <button className="dropdown-trigger-button">Dropdown Menu </button>
      } 
      else if (triggerType === "div"){
          return <div className="dropdown-trigger-button">Dropdown Menu </div>

      } else {
          return <img src="https://as1.ftcdn.net/jpg/01/16/24/44/1000_F_116244459_pywR1e0T3H7FPk3LTMjG6jsL3UchDpht.jpg" height={100} width={100}/>
      }
  },[]);

  const ref = useRef<HTMLElement | null>(null);


  return (
    <div ref={ref as React.RefObject<HTMLDivElement | null>}>
      
      {selectedItem}

      <div>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Enim itaque
        maiores soluta praesentium esse similique, sit saepe facilis sapiente
        hic provident cupiditate dolores modi fugit natus officiis temporibus,
        quo quas quibusdam est! Perferendis vitae ex est praesentium iusto!
        Necessitatibus, obcaecati. A, atque! Recusandae perspiciatis qui animi
        soluta voluptatem, eaque excepturi.
      </div>

      <div className="dropdown-controller-wrapper">

      <Dropdown
        handleTrigger={() => setComponentProps((prev) => ({...prev, isDropdownOpen : !prev.isDropdownOpen}))}
        handleCloseDropdown={() => setComponentProps((prev) => ({...prev, isDropdownOpen : false}))}
        trigger={getTrigger(componentProps.trigger)}
        isDropdownOpen={componentProps.isDropdownOpen}
        offset={componentProps.offset}
        dropdownMenuPosition={componentProps.dropdownMenuPosition}
        usePortal={componentProps.usePortal}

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

      <div>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Enim itaque
        maiores soluta praesentium esse similique, sit saepe facilis sapiente
        hic provident cupiditate dolores modi fugit natus officiis temporibus,
        quo quas quibusdam est! Perferendis vitae ex est praesentium iusto!
        Necessitatibus, obcaecati. A, atque! Recusandae perspiciatis qui animi
        soluta voluptatem, eaque excepturi.
      </div>

       <div>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam
        libero ut assumenda rem fugiat numquam repudiandae culpa consequatur
        voluptatum sunt nisi hic officiis pariatur quam alias, voluptates
        cupiditate omnis voluptatibus dolores sed iste dignissimos quis?
        Dignissimos nulla magni quis eligendi quidem temporibus quod officia,
        sint rerum, sequi soluta dolores quos!
      </div>

      {showControls && <DropdownControllers componentProps={componentProps} setComponentProps={setComponentProps}/>}
      </div>
      
     

    </div>
  );
};

export default DropdownController;
