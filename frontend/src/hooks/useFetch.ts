import { useState, useEffect } from "react";

type FetchState<T> = {
    data: T | null;
    loading: boolean;
    error: Error | null;
};

function useFetch<T = unknown>(fetchFn: () => Promise<T>, deps: any[] = []) {
    const [state, setState] = useState<FetchState<T>>({
        data: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        let isMounted = true;
        setState({ data: null, loading: true, error: null });

        fetchFn()
            .then((data) => {
                if (isMounted) setState({ data, loading: false, error: null });
            })
            .catch((error) => {
                if (isMounted) setState({ data: null, loading: false, error });
            });

        return () => {
            isMounted = false;
        };
    }, deps);

    return state;
}

export default useFetch;
