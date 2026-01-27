import "./theme.css"
import useLocalStorage from "./useLocalStorage"

export default function LightDarkModeToggle() {
    const [theme, setTheme] = useLocalStorage("theme", "dark")

    const handleToggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }

    console.log(theme);

    return (
        <div
            className="light-dark-mode"
            data-theme={theme}
        >
            <div className="toggle-container">
                <p>Hello, world!</p>
                <button
                    onClick={handleToggleTheme}
                >
                    Change Theme
                </button>
            </div>
        </div>
    )
}