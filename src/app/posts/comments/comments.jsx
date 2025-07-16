"use client";

import React, { useState } from "react";
import styles from "./comments.module.css"
import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";

// comment section only opens when we are logged in 

const Comment = () => {
    const { data: session, status } = useSession();
    const [desc, setDesc] = useState("");   
    const [showSuccess, setShowSuccess] = useState(false);

     const handleUpload = async () => {
        try {
            const res = await fetch("/api/comment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    desc,
                    useremail: session?.user?.email,
                    postslug: Math.random().toString(36).substring(2, 10),
                    date,                    
                    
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




    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Comments</h1>
            {
                status === "authenticated" ? (
                    <div className={styles.write}>
                        <textarea placeholder="write a comment...." className={styles.input}
                        onChange={(e) => setDesc(e.target.value)} value={desc}/> 
                        <button className={styles.button} onClick={handleUpload}>Upload</button>
                    </div>
                ):
                (
                    <Link href="/login">Login to write a comment</Link>
                )
            }

            {showSuccess && (
                <div className={styles.successPopup}>
                    Comment Posted Successfully
                </div>
            )}
            <div className={styles.comments}>
                <div className={styles.comment}>
                    <div className={styles.user}>
                        <Image className={styles.image} src="/logo.jpg" alt = "" width={50} height={50}></Image>
                        <div className={styles.userInfo}>
                            <span className={styles.username}>Janhvi Khattri</span>
                            <span className={styles.date}>01.10.2025</span>
                        </div>
                    </div>
                    <p className={styles.description}>
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. N
                        umquam reprehenderit earum cum deserunt nihil laborum quae cumque
                         nemo illo enim.
                    </p>
                </div>
            </div>
        </div>
    )
}
export default Comment;