import React, { useState } from "react";
import { MultipleOption } from "./MultipleChoice.types";
import "./MultipleChoice.css";

const MultipleChoice: React.FC = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [options, setOptions] = useState<MultipleOption[]>([
        {id:1, checked:false, item:"String"},
        {id:2, checked:false, item:"Boolean"},
        {id:3, checked:false, item:"Float"},
        {id:4, checked:false, item:"Character"},

    ]);
    const handleDropdown = () => setOpen(!open);
    const handleCheckbox = (id:number) => {
        const updated = options.map((ele) => id === ele.id ? {...ele, checked: !ele.checked} : ele);
        setOptions(updated);
    };

    return (
        <div className="multiple-choice-container">
            <div className="multiple-choice-header">
                <label htmlFor="dropdown" className="multiple-choice-label">
                    Which of the following are JavaScript data types?
                </label>
                <button onClick={() => handleDropdown()} id="dropdown" className="dropdown-button" >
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
export default MultipleChoice;