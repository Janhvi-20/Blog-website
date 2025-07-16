import styles from "./card.module.css";
import Image from "next/image";
import Link from "next/link";

const Card =() => {
    return (
        <div className={styles.container}>
           
                <div className={styles.imgcontainer}>
                <Image src = "/p1.jpeg" alt ="" fill className={styles.image}></Image>
                </div>
               <div className={styles.textcontainer}>
                <div className={styles.detail}>
                    <span className={styles.date}>11.09.2025 - </span>
                    <span className={styles.category}>Creative</span>
                </div>
                <Link href ="/posts"> 
                <h1>Lorem ipsum dolor sit amet corporis</h1>
                </Link>
                <p className={styles.desc}>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Libero asperiores similique explicabo quod vel adipisci velit sequi culpa veniam tenetur moles
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Libero asperiores similique explicabo quod vel adipisci velit sequi culpa veniam tenetur moles
                </p>
                <Link href ="/" className={styles.link}> Read More</Link>
                </div>
            </div>
    )
}
export default Card;