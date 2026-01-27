import "./github-profile-styles.css"
import { useEffect, useState } from "react"
import UserInfoDisplay from "./user-info-display";

export default function GithubProfileFinder() {
    const [username, setUsername] = useState('bcthunder');
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    const handleSubmit = () => {
        fetchGithubUserData();
    }

    const fetchGithubUserData = async () => {
        setLoading(true)
        const response = await fetch(`https://api.github.com/users/${username}`)
        const data = await response.json();

        if (data) {
            setUserData(data)
            setLoading(false)
            setUsername("")
        }

        console.log(data);
    }

    useEffect(() => {
        fetchGithubUserData()
    }, [])

    if (loading) {
        return <h1 className="loading">Loading data! Please wait...</h1>
    }

    return (
        <div className="github-profile-container">
            <div className="input-wrapper">
                <input
                    name="search-by-username"
                    type="text"
                    placeholder="Enter Github Username..."
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                />
                <button
                    onClick={handleSubmit}
                >
                    Search
                </button>
            </div>
            {
                userData !== null ? <UserInfoDisplay user={userData} /> : null
            }
        </div>
    );
}