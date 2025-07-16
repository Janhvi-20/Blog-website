import React from "react";
import styles from './blogpage.module.css';
import CardList from "../components/cardlist/CardList";
import Menu from "../components/menu/menu";

const categoryTitles = {
  fashion: { title: "Fashion Blog", background: "#ff73a2" },
  coding: { title: "Coding Blog", background: "#7dff95" },
  music: { title: "Music Blog", background: "#cfd450" },
    food: { title: "Food Blog", background: "#ffbe7d" },
    travel: { title: "Travel Blog", background: "#aa7dff" },
    creative: { title: "Creative Blog", background: "#7dffe7" },
    style: { title: "Style Blog", background: "#7dd6ff" },
};

const BlogPage = async ({ params }) => {
    const { category } = await params;
    const {title, background} = categoryTitles[category] || { title: "Blog", background: "#333" };
    return (
        <div className={styles.container}>
            <h1 className={styles.title} style={{background}}>{title}</h1>
            <div className={styles.content}>
                <CardList/>
                <Menu/>
            </div>
        </div>
    );
}
export default BlogPage;