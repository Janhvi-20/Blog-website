import React from "react";
import Menu from "../components/menu/menu";
import Image from "next/image";
import styles from "./page.module.css"
import Comment from "./comments/comments";

// page that opens when post is clicked

const Singlepage = () => {
    return (
        <div className= {styles.container}>
            <div className={styles.infocontainer}>
                <div className={styles.textconatiner}>
                    <h1 className={styles.title}>Lorem ipsum dolor sit amet consectetur adipisicing elit.</h1>
                    <div className={styles.user}>
                        <div className={styles.userimgcontainer}>
                            <Image src = "/p1.jpeg" alt = "" fill className={styles.avatar}></Image>
                        </div>
                        <div className={styles. userTextContainer}>
                            <span className={styles. username}>Archita Agrahari</span>
                            <span className={styles. date}>01.01.2024</span>
                        </div>
                    </div>
                </div>
                <div className={styles.imgcontainer}>
                    <Image className={styles.image} src = "/p1.jpeg" alt = "" fill/>
                </div>
            </div>
               <div className={styles.content}>
                <div className={styles.post}>
                    <div className={styles.description}>
                    <p>
                        Lorem ipsum dolor sit amet 
                        consectetur adipisicing elit. 
                        Voluptates quam maiores quo praesentium eum eaque
                         quaerat, voluptatibus eius asperiores totam labore accusamus in 
                         tempora dicta, autem assumenda
                        , similique velit explicabo!
                    </p>
                    <h2>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </h2>
                     <p>
                        Lorem ipsum dolor sit amet 
                        consectetur adipisicing elit. 
                        Voluptates quam maiores quo praesentium eum eaque
                         quaerat, voluptatibus eius asperiores totam labore accusamus in 
                         tempora dicta, autem assumenda
                        , similique velit explicabo!
                    </p>
                     <p>
                        Lorem ipsum dolor sit amet 
                        consectetur adipisicing elit. 
                        Voluptates quam maiores quo praesentium eum eaque
                         quaerat, voluptatibus eius asperiores totam labore accusamus in 
                         tempora dicta, autem assumenda
                        , similique velit explicabo!
                    </p>
                    </div>
                    <div className={styles.comment}>
                        <Comment/>
                    </div>
                </div>
                <Menu/>
                </div>
        </div>
    )
}
export default Singlepage;