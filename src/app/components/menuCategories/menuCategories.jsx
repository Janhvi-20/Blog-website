import Link from "next/link";
import React from "react";
import styles from "./menuCategories.module.css";

const MenuCategories = () => {
  return (
      <div className= {styles.categoryList}>

                <Link href="/music" className= {`${styles.categoryItem} ${styles.music}`}>
                Music
                </Link>

                <Link href="/fashion" className= {`${styles.categoryItem} ${styles.fashion}`}>
                Fashion
                </Link>

                <Link href="/food" className= {`${styles.categoryItem} ${styles.food}`}>
                Food
                </Link>

                <Link href="/travel" className= {`${styles.categoryItem} ${styles.travel}`}>
                Travel
                </Link>

                <Link href="/creative" className= {`${styles.categoryItem} ${styles.creative}`}>
                Creative
                </Link>

                <Link href="/coding" className= {`${styles.categoryItem} ${styles.coding}`}>
                Coding
                </Link>

            </div>

  );
};

export default MenuCategories;