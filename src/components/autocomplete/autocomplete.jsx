import { useEffect, useState } from "react";
import "./autocomplete-styles.css";
import Suggestions from "./suggestions";

// https://dummyjson.com/users

export default function Autocomplete() {
    const [loading, setLoading] = useState(false);
    const [users, setUsers] = useState([]);
    const [error, setError] = useState(null);
    const [searchParam, setSearchParam] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);
    const [filteredUsers, setFilteredUsers] = useState([]);

    const fetchListOfUsers = async () => {
        try {
            setLoading(true);
            const response = await fetch("https://dummyjson.com/users");
            const data = await response.json()

            console.log(data);

            if (data && data.users && data.users.length) {
                setLoading(false);
                setUsers(data.users.map((userItem) => userItem.firstName));
                setError(null);
            }

        } catch (error) {
            console.log(error);
            setError(error);
            setLoading(false);
        }
    }

    const handleInputChange = (event) => {
        const query = event.target.value.toLowerCase();
        setSearchParam(query);

        if (query.length > 1) {
            console.log("Query is longer than one char")
            const filteredData = users && users.length ?
                users.filter(item => item.toLowerCase().indexOf(query) > -1)
                : []

            setFilteredUsers(filteredData);
            setShowDropdown(true);
        } else {
            setShowDropdown(false);
        }
    }

    const handleClick = (event) => {
        setShowDropdown(false);
        setSearchParam(event.target.innerText);
        setFilteredUsers([]);
    }

    useEffect(() => {
        fetchListOfUsers();
    }, [])

    console.log(users, filteredUsers);

    return (
        <div className="autocomplete-container">
            {
                loading ? (<h1>Loading data! Please wait...</h1>) :
                    <input
                        name="search-users"
                        placeholder="Search for users here..."
                        value={searchParam}
                        onChange={handleInputChange}
                    />
            }
            {
                showDropdown &&
                <Suggestions
                    data={filteredUsers}
                    handleClick={handleClick}
                />
            }
        </div>
    )
}