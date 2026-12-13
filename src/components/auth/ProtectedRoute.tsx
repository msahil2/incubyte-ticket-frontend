"use client";
import React from 'react'
import { useRouter } from 'next/router';

type Props = {
    children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
    const router = useRouter();
    const [isAuthenticated, setAuthState] = React.useState<boolean>(false);
    
    React.useEffect(() => {
        const record = localStorage.getItem("accessToken");
        if (!record || record.length === 0) {
            router.push("/auth");
            return;
        }
        setAuthState(true);
    });

  return (
    <>
    {
        isAuthenticated ? {children} : null
    }
    </>
  )
}

export default ProtectedRoute