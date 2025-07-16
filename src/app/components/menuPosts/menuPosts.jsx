import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from './menuPosts.module.css'
const MenuPosts =({withImage}) => {
    return (
        <div className={styles.items}>
                <Link href ="/" className={styles.item}>
                {withImage &&(<div className={styles.imgcontainer}>
                   <Image src="/p1.jpeg" alt ="" fill className={styles.image}></Image>
                </div>)}
                <div className={styles.textcontainer}>
                    <span className={`${styles.category} ${styles.travel}`}>
                        Travel
                    </span>
                    <h3 className={styles.titledesc}> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut expedita voluptatem 
                    </h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Archita Agrahari </span>
                        <span className={styles.date}> 10.03.2025</span>
                    </div>
                </div>
                </Link>

                <Link href ="/" className={styles.item}>
                {withImage &&(<div className={styles.imgcontainer}>
                   <Image src="/p1.jpeg" alt ="" fill className={styles.image}></Image>
                </div>)}
                <div className={styles.textcontainer}>
                    <span className={`${styles.category} ${styles.creative}`}>
                        Creative
                    </span>
                    <h3 className={styles.titledesc}> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut expedita voluptatem 
                    </h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Archita Agrahari </span>
                        <span className={styles.date}> 10.03.2025</span>
                    </div>
                </div>
                </Link>

                <Link href ="/" className={styles.item}>
                {withImage &&(<div className={styles.imgcontainer}>
                   <Image src="/p1.jpeg" alt ="" fill className={styles.image}></Image>
                </div>)}
                <div className={styles.textcontainer}>
                    <span className={`${styles.category} ${styles.food}`}>
                        Food
                    </span>
                    <h3 className={styles.titledesc}> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut expedita voluptatem 
                    </h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Archita Agrahari </span>
                        <span className={styles.date}> 10.03.2025</span>
                    </div>
                </div>
                </Link>

                <Link href ="/" className={styles.item}>
                {withImage &&(<div className={styles.imgcontainer}>
                   <Image src="/p1.jpeg" alt ="" fill className={styles.image}></Image>
                </div>)}
                <div className={styles.textcontainer}>
                    <span className={`${styles.category} ${styles.fashion}`}>
                        Fashion
                    </span>
                    <h3 className={styles.titledesc}> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut expedita voluptatem 
                    </h3>
                    <div className={styles.detail}>
                        <span className={styles.username}>Archita Agrahari </span>
                        <span className={styles.date}> 10.03.2025</span>
                    </div>
                </div>
                </Link>

            </div>
            

    )
}
export default MenuPosts;