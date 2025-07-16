"use client"

import React, { useContext } from "react";
import styles from './themetoggle.module.css'
import Image from "next/image";
import { ThemeContext } from "@/app/context/ThemeContext";

//theme toggle option shown

const ThemeToggle = () =>{

    const {toggle, theme} = useContext(ThemeContext);
    console.log(theme);



    return (
        <div className= {styles.container} onClick={toggle} style = {
            theme == "dark" ? {backgroundColor :"white" } : {backgroundColor : "#0f172a"}
        }>
           <Image src = "/moon.png" alt ="" width={14} height={14} ></Image>
           <div className={styles.ball} 
            style={{
             transform: theme === "dark" ? "translateX(0px)" : "translateX(24px)",
             background: theme === "dark" ? "#0f172a" : "white"
              }}
            />
           <Image src = "/sun.png" alt = "" width={14} height={14}></Image>
        </div>
    )
}
export default ThemeToggle;