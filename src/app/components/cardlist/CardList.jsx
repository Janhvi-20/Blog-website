import React from "react";
import styles from './CardList.module.css'
import Pagination from "../pagination/pagination";
import Image from "next/image";
import Card from "@/app/card/card";

const CardList = () =>{
    return (
        <div className= {styles.container}>
           
           <h1 className={styles.title}>Recent Posts</h1>
           <div className={styles.posts}>
            <Card/>
            <Card/>
            <Card/>
            <Card/>
            <Pagination></Pagination>
           </div>
        </div>
    )
}
export default CardList;