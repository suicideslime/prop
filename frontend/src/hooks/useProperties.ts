import { useState, useEffect } from "react";
import { api } from "@/services/api";
import { useSearchParams } from "next/navigation";
import { parseAppSegmentConfig } from "next/dist/build/segment-config/app/app-segment-config";

interface Property {
    id: string;
    title: string;
    description: string;
    price: number;
    location: string;
    type: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    images: string[];
    amenities: string[];
    createdAt: string;
}

interface Filters {
    search: string;
    type: string;
    minPrice: number;
    maxPrice: number;
    amenities: string[];
    sort: string;
}

export function useProperties(filters: Filters) {
    const _params = useSearchParams();
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                setLoading(true);
                setError(null);
                const params = new URLSearchParams(_params.toString());
                if (filters.search) params.append("search", filters.search);
                if (filters.type) params.append("type", filters.type);
                if (filters.minPrice !== undefined)
                    params.append("minPrice", filters.minPrice.toString());
                if (filters.maxPrice !== undefined)
                    params.append("maxPrice", filters.maxPrice.toString());
                if (filters.amenities.length)
                    params.append("amenities", filters.amenities.join(","));
                if (filters.sort) params.append("sort", filters.sort);
                const customParams = Object.entries(filters).every(
                    ([key, value]) => {
                        return !value;
                    }
                );
                console.log(params.toString(), "Custom Parasm");

                const response = await api.get(
                    `/properties${`?${params.toString()}`}`
                );
                console.log(response.data.data);
                setProperties(response.data.data);
            } catch (err) {
                console.error("Error fetching properties:", err);
                setError("Failed to fetch properties. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, [
        filters.search,
        filters.type,
        filters.minPrice,
        filters.maxPrice,
        filters.sort,
        filters.amenities.join(","), // ✅ Use join to compare array values
    ]);

    return { properties, loading, error };
}
