import React, { useState } from "react";
import { RadioOption } from "./RadioButton.types";
import "./RadioButton.css";

const RadioButton: React.FC = () => {
    const [open, setOpen] = useState<boolean>(false);
    const [options, setOptions] = useState<RadioOption[]>([
        {id:1, selected:false, item:"State"},
        {id:2, selected:false, item:"Props"},
        {id:3, selected:false, item:"Context"},
        {id:4, selected:false, item:"Refs"},

    ]);
    const handleDropdown = () => setOpen(!open);
    const handleRadio = (id:number) => {
        const updated = options.map((ele) => id === ele.id ? {...ele, selected: true} : {...ele, selected: false});
        setOptions(updated);
    };

    return (
        <div className="multiple-choice-container">
            <div className="multiple-choice-header">
                <label htmlFor="radio" className="multiple-choice-label">
                    How do you pass data from parent component?
                </label>
                <button onClick={() => handleDropdown()} id="radio" className="dropdown-button" >
                    &#x25BC;
                </button>
            </div>
            {open && (
                <ul className="options-list">
                    {options.map((item) => (
                        <li key={(item.id)}>
                            <label>
                                <input 
                                  type="radio"
                                  checked={item.selected}
                                  onChange={() => handleRadio(item.id)}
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
export default RadioButton;