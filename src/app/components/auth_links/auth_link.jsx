
"use client";

import { useState } from "react";
import styles from "./auth_link.module.css";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

const Auth_link = () => {
    const { status } = useSession();
    const [open, setOpen] = useState(false);

    return (
        <>
            {status === "unauthenticated" ? (
                <Link href="/login" className={styles.link}>
                    Login
                </Link>
            ) : status === "authenticated" ? (
                <>
                    <Link href="/write" className={styles.link}>
                        Write
                    </Link>
                    <span
                        className={styles.link}
                        onClick={() => signOut()}
                    >
                        Logout
                    </span>
                </>
            ) : null}

            <div
                className={styles.burger}
                onClick={() => setOpen(!open)}
            >
                <div className={styles.line}></div>
                <div className={styles.line}></div>
                <div className={styles.line}></div>
            </div>

            {open && (
                <div className={styles.responsiveMenue}>
                    <Link href="/">Homepage</Link>
                    <Link href="/">About</Link>
                    <Link href="/contactUs">Contact</Link>

                    {status === "unauthenticated" ? (
                        <Link href="/login">Login</Link>
                    ) : status === "authenticated" ? (
                        <>
                            <Link href="/write">Write</Link>
                            <span onClick={() => signOut()}>
                                Logout
                            </span>
                        </>
                    ) : null}
                </div>
            )}
        </>
    );
};

export default Auth_link;