import React, { useState } from "react";
import { CheckBoxOption } from "./CheckBox.types";
import "./CheckBox.css";

const CheckBox: React.FC = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [options, setOptions] = useState<CheckBoxOption[]>([
        {id:1, checked:false, item:"useState"},
        {id:2, checked:false, item:"useEffect"},
        {id:3, checked:false, item:"useMemo"},
        {id:4, checked:false, item:"useReducer"},

    ]);
    const handleDropdown = () => setOpen(!open);
    const handleCheckbox = (id:number) => {
        const updated = options.map((ele) => id === ele.id ? {...ele, checked: true} : {...ele, checked: false});
        setOptions(updated);
    };

    return (
        <div className="multiple-choice-container">
            <div className="multiple-choice-header">
                <label htmlFor="checkbox" className="multiple-choice-label">
                    Which hook performs side effects?
                </label>
                <button onClick={() => handleDropdown()} id="checkbox" className="dropdown-button" >
                    &#x25BC;
                </button>
            </div>
            {open && (
                <ul className="options-list">
                    {options.map((item) => (
                        <li key={(item.id)}>
                            <label>
                                <input 
                                  type="checkbox"
                                  checked={item.checked}
                                  onChange={() => handleCheckbox(item.id)}
                                />
                                {item.item}
                            </label>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}
export default CheckBox;