import { useState, useEffect } from "react"
import ThemeToggle from "./components/ThemeToggle";

const App = () => {
    //initializing the theme at startup
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "light";
    });

    //sync theme with dom and storage
    useEffect(() => {
        document.documentElement.classList.remove("light", "dark");
        document.documentElement.classList.add(theme);
        localStorage.setItem("theme", theme);
    }, [theme])

    //theme toggle
    const toggleTheme = () => {
        console.log("button clicked");
        setTheme(prev => prev === "light" ? "dark" : "light")
    }

    //states for login form
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        //temporary login logic
        console.log("Email:", email);
        console.log("Password:", password);
    }


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900
                  text-gray-900 dark:text-gray-100
                  transition-colors">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />

            <form
                onSubmit={handleSubmit}
                className="w-full max-w-sm p-6 rounded-xl shadow-md
                 bg-white dark:bg-gray-800"
            >
                <h1 className="text-2xl font-semibold mb-6 text-center">
                    Login
                </h1>

                {/* email */}
                <div className="mb-4">
                    <label className="block mb-1">Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 rounded border
                     bg-white dark:bg-gray-700
                     border-gray-300 dark:border-gray-600"
                    />
                </div>

                {/* password */}
                <div className="mb-6">
                    <label className="block mb-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2 rounded border
                     bg-white dark:bg-gray-700
                     border-gray-300 dark:border-gray-600"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-2 rounded
                   bg-blue-600 hover:bg-blue-700
                   text-white"
                >
                    Login
                </button>
            </form>
        </div>
    )
}

export default App
