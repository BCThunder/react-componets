import { useState } from "react";
import MenuList from "./menu-list"
import { FaMinus, FaPlus } from "react-icons/fa"

function MenuItem({ item }) {
    const [displayCurrentChildren, setDisplayCurrentChildren] = useState({});

    const handleToggleChildren = (getCurrentLabel) => {
        setDisplayCurrentChildren({
            ...displayCurrentChildren,
            [getCurrentLabel]: !displayCurrentChildren[getCurrentLabel]
        })
    }

    return (
        <li>
            <div className="menu-item-container">
                <p>{item.label}</p>
                {
                    item && item.children && item.children.length ?
                        <span
                            className="expand-menu-button"
                            onClick={() => handleToggleChildren(item.label)}
                        >
                            {
                                displayCurrentChildren[item.label] ? <FaMinus color="#fff" size={14} /> : <FaPlus color="#fff" size={14} />
                            }
                        </span>
                        : null
                }
            </div>

            {
                item && item.children && item.children.length > 0 && displayCurrentChildren[item.label] ?
                    <MenuList list={item.children} />
                    : null
            }
        </li>
    )
}

export default MenuItem;