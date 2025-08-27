import { createContext, useEffect, useState } from 'react';

export const ThemeAppContext = createContext();

const ThemeContext = ({children}) => {

    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "light";
    })

    useEffect(() => {
        document.querySelector('html').setAttribute("data-theme", theme)
        localStorage.setItem("theme", theme);
    }, [theme])


    const toggle = () => {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
    }

    return (
        <ThemeAppContext.Provider value={{ theme, toggle }}>
          {children}
        </ThemeAppContext.Provider>
    );
};

export default ThemeContext;