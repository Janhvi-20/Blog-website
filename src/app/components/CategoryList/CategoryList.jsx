import React from "react";
import styles from './categorylist.module.css'
import Link from "next/link";
import Image from "next/image";

const CategoryList = () =>{
    return (
        <div className= {styles.container}>
            <h1 className={styles.title}>Popular Categories</h1>
            <div className={styles.categories}>
                
                    <Link href= "/style" className={`${styles.category} ${styles.style}`}>
                    <Image src ="/style.png" alt ="" width={32} height={32} className={styles.image}>
                    </Image>
                    Style
                    </Link>
                    
                    <Link href= "/fashion" className={`${styles.category} ${styles.fashion}`}>
                    <Image src ="/fashion.png" alt ="" width={32} height={32} className={styles.image}>
                    </Image>
                    Fashion
                    </Link>

                    <Link href= "/coding" className={`${styles.category} ${styles.coding}`}>
                    <Image src ="/coding.png" alt ="" width={32} height={32} className={styles.image}>
                    </Image>
                    Coding
                    </Link>

                    <Link href= "/food" className={`${styles.category} ${styles.food}`}>
                    <Image src ="/food.png" alt ="" width={32} height={32} className={styles.image}>
                    </Image>
                    Food
                    </Link>

                    <Link href= "/travel" className={`${styles.category} ${styles.travel}`}>
                    <Image src ="/travel.png" alt ="" width={32} height={32} className={styles.image}>
                    </Image>
                    Travel
                    </Link>

                    <Link href= "/creative" className={`${styles.category} ${styles.creative}`}>
                    <Image src ="/culture.png" alt ="" width={32} height={32} className={styles.image}>
                    </Image>
                    Creative
                    </Link>

            </div>
        </div>
    )
}
export default CategoryList;