"use client";

import { ReactNode } from "react";
import {
    environmentManager,
    QueryClient,
    QueryClientProvider,
} from "@tanstack/react-query";

const makeQueryClient = () => {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 30 * 1000,
            }
        }
    })
}

let browserQueryClient: QueryClient | undefined = undefined;

const getQueryClient = () => {
    if (environmentManager.isServer()) {
        return makeQueryClient();
    } else {
        if (!browserQueryClient) {
            browserQueryClient = makeQueryClient();
        }
        return browserQueryClient;
    }
}

export const QueryProviders = ({ children }: { children: ReactNode }) => {
    const queryClient = getQueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}