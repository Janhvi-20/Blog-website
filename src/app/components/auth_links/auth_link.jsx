"use client"

import { useState } from 'react';
import React  from "react";
import styles from './auth_link.module.css'
import Link from "next/link";
import { signOut, useSession } from 'next-auth/react';

//authentication status mentained 
// managing the links with which authentication is don

const Auth_link = () =>{

    const { status } = useSession();
    const [open, setOpen] = useState(false);

    return (<>
    {
        status == "unauthenticated" ? (   //not authenticated = login option
            <Link href = "/login" className={styles.link} >Login</Link>
        ) : (
            <>
            <Link href ="/write" className={styles.link}>Write</Link>   {/*authenticated logout option shown*/}
            <span className={styles.link} onClick={signOut}>Logout</span>
            </>
        )
    }
    <div className={styles.burger} onClick={() => setOpen(!open)}>  {/* for phone design*/}
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
    </div>
    {open && (
        <div className={styles.responsiveMenue}>
            <Link href="/">Homepage</Link>
            <Link href="/">About</Link>
            <Link href="/contactUs">Contact</Link>
            {
            status == "notauthenticated" ? (   //not authenticated = login option
            <Link href = "/login">Login</Link>
            ) : (
            <>
            <Link href ="/write">Write</Link>   //authenticated logout option shown
            <span className={styles.link}>Logout</span>
            </>
            )
          }
        </div>
    )}
    </>    
    );
}
export default Auth_link;