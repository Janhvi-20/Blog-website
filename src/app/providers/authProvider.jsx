"use client"

import { SessionProvider } from "next-auth/react";
import React from "react";

// authentication session provider

const AuthProvider = ({children}) => {
    return (
        <SessionProvider>{children}</SessionProvider>
    )
}

export default AuthProvider;