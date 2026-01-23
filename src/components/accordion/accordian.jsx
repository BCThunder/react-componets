import "./styles.css";
import { useState } from "react";

import data from "./data.js";

// Accordian for FAQ
function Accordian() {
    const [selected, setSelected] = useState(null);
    const [enableMultiSelection, setEnableMultiSelection] = useState(false);
    const [multipleSelected, setMultipleSelected] = useState([]);

    const handleSingleSelection = (getCurrentId) => {
        setSelected(getCurrentId === selected ? null : getCurrentId);
    }

    // If item isn't selected add to the multiSelection array,
    // else remove it 
    const handleMultipleSelection = (getCurrentId) => {
        let multipleCopy = [...multipleSelected];
        const findIndexOfCurrentId = multipleCopy.indexOf(getCurrentId)

        if (findIndexOfCurrentId === -1) { multipleCopy.push(getCurrentId); }
        else { multipleCopy.splice(findIndexOfCurrentId, 1); }

        console.log(multipleCopy);
        setMultipleSelected(multipleCopy);
    }

    console.log(selected);
    return (
        <div className="wrapper">
            <button
                onClick={() => setEnableMultiSelection(!enableMultiSelection)}
                className={enableMultiSelection ? 'active' : ''}
                aria-pressed={enableMultiSelection}
            >
                {enableMultiSelection ? 'Disable Multi Selection' : 'Enable Multi Selection'}
            </button>
            <div className="accordian">
                {data && data.length > 0 ?
                    data.map((dataItem) => (
                        <div className="item" key={dataItem.id}>
                            <div
                                onClick={() => (
                                    enableMultiSelection ?
                                        handleMultipleSelection(dataItem.id) :
                                        handleSingleSelection(dataItem.id)
                                )}
                                className="title">
                                <h3>{dataItem.question}</h3>
                                <span>{selected === dataItem.id ? '-' : '+'}</span>
                            </div>
                            {selected === dataItem.id || multipleSelected.indexOf(dataItem.id) !== -1 ? (
                                <div className="content">
                                    {dataItem.answer}
                                </div>
                            ) : null}
                        </div>
                    ))
                    : <div>No data found...</div>
                }
            </div>
        </div>
    );
}

export default Accordian;