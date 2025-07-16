//session provider

"use client"

import React, { useContext, useEffect, useState } from "react"
import { ThemeContext } from "../context/ThemeContext"

const ThemeProvider =({ children }) => {
    const {theme} = useContext(ThemeContext)    //retrieves the current theme
    const [mounted , setMounted] = useState(false);

    useEffect (() => {       //to make sure the variable is mounted
        setMounted(true);
    }, []);


    return (
        <div className= {theme}> {children}</div>
    )
}

export default ThemeProvider;