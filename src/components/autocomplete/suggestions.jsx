import "./autocomplete-styles.css"


export default function Suggestions({ data, handleClick }) {
    return (
        <ul className="suggestions-container">
            {
                data && data.length ?
                    data.map((item, index) =>
                        <li
                            key={index}
                            onClick={handleClick}
                        >
                            {item}
                        </li>)
                    : null
            }
        </ul>
    )
}