"use client";


import styles from "./write.module.css";
import { useState } from "react";
import { CommonEditor } from "./CommonEditor";
import { useSession } from "next-auth/react";
import { v4 as uuidv4 } from 'uuid';



// links open only when authenticated else not visible 
// to write and post blogs

const WritePage = () => {
    const { data: session } = useSession();
    const [value, setValue] = useState("");
    const [catSlug, setCatSlug] = useState("");
    const [title, setTitle] = useState("");
    const [showDropdown, setShowDropdown] = useState(true);
    const [showSuccess, setShowSuccess] = useState(false);


    const handleEditorChange = (name, data) => {
        setValue(data);
        console.log('editor content', data);
    }


    const handlePublish = async () => {
        try {
            const res = await fetch("/api/post", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    slug: title.toLowerCase().replace(/\s+/g, "-"),
                    title,
                    desc: value,
                    userEmail: session?.user?.email,
                    catSlug,
                }),
            });


            if (!res.ok) {
                const text = await res.text();
                throw new Error(`server error : ${res.status} - ${text}`);
            }
            const data = await res.json(); // only do this if res is really JSON
            console.log(data);
            setShowSuccess(true);

            setTimeout(() => {
            setShowSuccess(false);
        }, 3000);

        } catch (err) {
            console.error("Failed to publish post:", err);
        }
    };

    if (!session) {
        return <div>Please log in to write a post.</div>;
    }


    return (
        <div className={styles.container}>
            <div className={styles.editor}>

                <h2 className={styles.heading}>Title</h2>
                <input className={styles.title}
                    onChange={(e) => setTitle(e.target.value)}
                    required ></input>

                <CommonEditor
                    className={styles.textarea}
                    name="description"
                    value={value}
                    onChange={handleEditorChange}
                    label="Write your story"
                />

            </div>
            {showSuccess && (
                <div className={styles.successPopup}>
                    Post published successfully!
                </div>
            )}

            <div className={styles.categorymanager}>
                {showDropdown ?
                    (<select className={styles.dropdown}
                        value={catSlug}
                        onChange={(e) => { setCatSlug(e.target.value); setShowDropdown(false) }} required>
                        <option value="">Select a category</option>
                        <option value="music">Music</option>
                        <option value="fashion">Fashion</option>
                        <option value="creative">Creative</option>
                        <option value="coding">Coding</option>
                        <option value="food">Food</option>
                        <option value="travel">Travel</option>
                        <option value="style">Style</option>
                    </select>) :
                    (
                        (catSlug && typeof catSlug === "string" && <div className={styles.selectedCategory}
                            onClick={() => setShowDropdown(true)}>
                            {catSlug.charAt(0).toUpperCase() + catSlug.slice(1)}
                        </div>)
                    )
                }
            </div>
            <button className={styles.publish}
                onClick={handlePublish}>Publish</button>
        </div>
    )
};

export default WritePage;