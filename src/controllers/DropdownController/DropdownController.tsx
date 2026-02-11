import { useCallback, useMemo, useState } from "react";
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
      usePortal: false,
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


  return (
    <div>
      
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

      <div>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. A doloremque asperiores molestias distinctio tempora explicabo ullam officia rerum! Officia aspernatur voluptate dolorem exercitationem aut, consequatur repellendus ea hic. Earum eius exercitationem ducimus vel veniam velit, aliquam nulla sequi omnis, nesciunt ut? Laboriosam necessitatibus eaque quibusdam sed earum placeat asperiores maxime dicta minus. Consequatur, quam illum sint tempore expedita est harum quasi totam alias assumenda necessitatibus nemo quod eius cum porro voluptate sunt ullam fugiat in soluta, modi sapiente et qui earum! Corrupti atque molestiae est ratione doloribus tempore accusamus consequuntur rem tempora iusto? Aut perferendis facere quibusdam obcaecati amet? Voluptate deleniti quidem aspernatur obcaecati nostrum harum, maxime eum nesciunt esse at, iure ut. Ut aspernatur nobis accusamus deserunt, recusandae ducimus atque eum necessitatibus sed unde vero ratione ex porro praesentium sint reiciendis provident. Sit magnam velit delectus. Nam, praesentium sit. Aliquid magnam iste explicabo adipisci excepturi unde, nemo temporibus ipsa quaerat minima culpa soluta illo voluptatibus recusandae, animi consequatur quam inventore iure quia laudantium ipsam esse? Fugiat iste assumenda modi cupiditate rerum, qui illo quisquam ratione, quaerat ducimus recusandae quia numquam. A, quos quia. Minima, ut modi. Ex sit adipisci temporibus sapiente soluta officiis id quae non suscipit. Itaque reiciendis in, beatae quo dolorum sapiente soluta perspiciatis, dolorem dolores impedit repudiandae pariatur possimus. Distinctio exercitationem facere animi eius quos deleniti soluta error corrupti, temporibus omnis consequatur rem. Perferendis rerum commodi, molestiae expedita ipsum nesciunt non temporibus earum tempora cumque voluptatibus odio itaque doloribus possimus tenetur exercitationem, ipsam labore! In obcaecati eveniet recusandae soluta nemo est dolores sequi doloribus ipsam laborum labore, rem amet ducimus placeat! Quod eligendi deserunt repellat aperiam dolorem? Veritatis deserunt tempore ipsa eligendi officia repellat. Nobis nostrum doloremque animi, ipsa labore nisi repellat dolores molestias ab quas quo ea eligendi optio adipisci doloribus illo libero impedit incidunt. Necessitatibus repudiandae ipsam eum nobis animi eveniet esse! Fugit amet repellendus enim accusantium harum praesentium, rerum libero fugiat cumque molestiae, distinctio ut consequuntur facilis nobis molestias nisi quam. Nisi, incidunt debitis. Assumenda asperiores quia beatae dolor repellendus minima debitis eveniet earum qui a. Officiis saepe commodi eius repudiandae nostrum nemo ipsa, repellendus obcaecati necessitatibus quia unde labore ut illum maxime pariatur ducimus enim vitae et debitis dolor recusandae est numquam sint quo! Quos incidunt deserunt pariatur beatae a minus fugit fugiat veniam rem consectetur sapiente, cum consequuntur, corporis id distinctio ullam esse, repudiandae rerum. Inventore saepe quae animi et repudiandae voluptatum accusantium magnam dignissimos minus repellat suscipit, recusandae optio, corporis dolore ad, dolores assumenda omnis aliquam quos? Voluptates, tempore, voluptate vel rerum maiores reprehenderit odit officiis repellendus alias in sapiente. Molestias, iste dolore facere minus, praesentium reprehenderit aliquam, consequuntur blanditiis doloremque reiciendis tenetur delectus ullam natus modi doloribus quos. Quas tempore, optio tempora blanditiis non labore! Qui libero ipsam molestias minima, neque voluptatum quibusdam beatae laudantium esse, illo molestiae eos quod commodi nihil! Soluta deleniti cumque nam officiis reiciendis fugiat voluptas suscipit dolores eos sunt ea ducimus inventore quisquam doloribus unde, laboriosam doloremque optio dolorum veritatis ratione placeat cum tempora?
      </div>
      
     

    </div>
  );
};

export default DropdownController;
