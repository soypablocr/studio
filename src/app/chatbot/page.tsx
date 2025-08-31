
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// This page is no longer in use and redirects to the homepage.
export default function DeprecatedChatbotPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/');
    }, [router]);

    return null;
}
