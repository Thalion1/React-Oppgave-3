import React, { useEffect, useState } from "react";

export const ThemeProvider = ({ children, theme }) => {
    const [item, setTheme] = useState('dark')
    useEffect(() => {
        setTheme(theme)
    }, [theme]);

    return (
        <div id="themes" className={item}>
            {children}
        </div>
    );
};
