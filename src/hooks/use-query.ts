
"use client";

import { useState, useEffect, useCallback, useRef } from "react";

type QueryFunction<T, U> = (args: T) => Promise<U>;

type UseQueryOptions = {
    refetchInterval?: number; // in milliseconds
    enabled?: boolean;
};

export function useQuery<T, U>(
    queryFn: QueryFunction<T, U>,
    args: T,
    options: UseQueryOptions = {}
) {
    const { refetchInterval, enabled = true } = options;
    const [data, setData] = useState<U | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const fetchData = useCallback(async () => {
        if (!enabled) {
            setIsLoading(false);
            return;
        };
        setIsLoading(true);
        setError(null);
        try {
            const result = await queryFn(args);
            setData(result);
        } catch (e: any) {
            setError(e.message || "An unknown error occurred");
        } finally {
            setIsLoading(false);
        }
    }, [queryFn, JSON.stringify(args), enabled]); // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => {
        fetchData();

        if (refetchInterval) {
            intervalRef.current = setInterval(fetchData, refetchInterval);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [fetchData, refetchInterval]);

    return { data, isLoading, error, refetch: fetchData };
}
