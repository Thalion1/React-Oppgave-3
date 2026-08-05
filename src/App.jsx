import React, { createContext, useContext, useState } from "react";
import "./App.css";
import { ThemeProvider } from "./ThemeProvider";

export default function App() {
    const [theme, setTheme] = useState("dark");
    function test() {
        if (theme === 'dark') {
            setTheme("light");
        }else {
            setTheme('dark');
        }
        console.log('test')
    }
    return (
        
        <ThemeProvider theme={theme}>
            <div>
                <p>Du bruker nå {theme} mode!</p>
                <button onClick={test}>Switch</button>
            </div>
        </ThemeProvider>
    );
}

/*


*/