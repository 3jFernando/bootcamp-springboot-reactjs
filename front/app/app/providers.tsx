'use client'

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import AuthGuard from "@/components/layout/AuthGuard";

export const Providers = ({ children }: { children: React.ReactNode }) => {
    const [queryClient] = useState(() => new QueryClient());
    return (
        <AuthGuard>
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </AuthGuard>
    );
};