import React from "react";
import styles from './featured.module.css'
import Image from "next/image";

const Featured = () =>{
    return (
        <div className= {styles.container}>
            <h1 className={styles.title}>
                <b className={styles.bold}>Hey, welcome to ideajam!</b> Discover my stories and journey.
            </h1>
            <div className={styles.post}> 
                <div className={styles.imgContainer}>
                    <Image src ="/p1.jpeg" alt ="" fill className={styles.image}></Image>
                </div>
                <div className={styles.textContainer}>
                    <h1 className={styles.postTitle}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vel quasi ipsa blanditiis nobis ducimus. Modi blanditii</h1>
                    <p className={styles.postDescription}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates minus ad eaque aspernatur expedita fugiat quas, nulla animi corporis totam nam iusto nobis rerum, voluptas reprehenderit, libero similique. Deserunt, quia.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum reiciendis repellendus saepe id sequi. Illo, nobis earum aperiam saepe veritatis necessitatibus quod vero vitae magnam nihil pariatur voluptate distinctio nulla?
                    </p>
                    <button className={styles.button}>Read More</button>
                </div>
            </div>
        </div>
    )
}
export default Featured;