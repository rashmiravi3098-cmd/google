import React,{useState} from 'react'

const LightDark = () => {
    const [theme,setTheme] = useState(
    localStorage.getItem("theme") || "light"
    );

    const changeTheme = () => {
    const newTheme = theme === "light" ? "dark":"light";

        setTheme(newTheme);
        localStorage.setItem("theme", newTheme);
    };

  return (
    <div style={{
            backgroundColor:theme === "light" ? "white": "#222",
            color:theme === "light" ? "black": "white",
            minHeight:"100vh",
            textAlign:"center",
            padding:"20px"
        }}>
            <h1>Dark Mode/Light Mode</h1>
            <h2>Current Theme:{theme}</h2>
            <button onClick={changeTheme}>
                {theme === "light" ? "Dark Mode":"Light Mode"}
            </button>
            <p>Welcome to my React Application!</p>
    </div>
  )
}

export default LightDark