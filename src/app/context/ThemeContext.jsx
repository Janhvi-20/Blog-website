"use client"

import { createContext , useEffect, useState } from "react";


export const ThemeContext = createContext();    //context object

const getFromLocalStorage = () => {          // to get theme value from local storage
    if (typeof window !== "undefined")      // to check in browser environment else returns error
    {const value = localStorage.getItem("theme");
    return value || "light"; }          // default theme light
};

export const ThemeContextProvider = ({ children }) => {
    const [theme , setTheme ] = useState (() => {         //initializes the theme
        return getFromLocalStorage();
    });

    const toggle = () => {
        setTheme (theme == "light" ? "dark" : "light");   //toggling

    };

    useEffect (() => {
        localStorage.setItem("theme" , theme);     //sync with local storage
    }, [theme]);

    return <ThemeContext.Provider value = {{theme, toggle}}>
        {children || null}
        </ThemeContext.Provider>;
};