import React from "react";
import type { DropdownItem } from "../../../types/components/Table";

type DropdownFieldProps = {
  selectedValue: string;
  options: DropdownItem[];
  onChangeHandler: (
    e: React.ChangeEvent<HTMLSelectElement, HTMLSelectElement>,
  ) => void;
};

const DropdownField : React.FC<DropdownFieldProps> = ({ selectedValue, options, onChangeHandler}) => {

  return (
    <div className="table-dropdown-wrapper">
      <select value={selectedValue} className='table-dropdown-field' onChange={onChangeHandler}>
          {
            options.map((item) => (<option key={item.id} value={item.id}>{item.displayName}</option>))
          }
      </select>
    </div>

  )
}

export default DropdownField

// type DropdownFieldProps = {
//   selectedValue: string;
//   options: DropdownItem[];
//   onChangeHandler: (
//     e : string
//   ) => void;
// };


// const DropdownField: React.FC<DropdownFieldProps> = ({
//   selectedValue,
//   options,
//   onChangeHandler,
// }) => {
//   const [openDropdown, setOpenDropdown] = useState<boolean>(false);

//   return (
//     <Dropdown
//       isDropdownOpen={openDropdown}
//       handleTrigger={() => setOpenDropdown((prev) => !prev)}
//       handleCloseDropdown={() => setOpenDropdown(false)}
//       trigger={
//         <div>
//           {options.find((item) => item.id === selectedValue)?.displayName || ""}
//         </div>
//       }
//     >
//       <ul className="dropdown-menu">
//         {options.map((item) => (
//           <DropdownMenuItem
//             key={item.id}
//             id={item.id}
//             label={item.displayName}
//             onClick={() => onChangeHandler(item.id)}
//           />
//         ))}
//       </ul>
//     </Dropdown>
//   );
// };

// export default DropdownField;
