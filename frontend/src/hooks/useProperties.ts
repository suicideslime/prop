"use client";

import { useState, useEffect } from "react";
import { api } from "@/services/api";
import { useSearchParams } from "next/navigation";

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

export function useProperties(filters: any) {
    const query = new URLSearchParams();
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                setLoading(true);
                setError(null);
                if (filters.search) query.append("search", filters.search);
                if (filters.type) query.append("type", filters.type);
                if (filters.minPrice)
                    query.append("minPrice", filters.minPrice.toString());
                if (filters.maxPrice)
                    query.append("maxPrice", filters.maxPrice.toString());
                if (filters.amenities.length)
                    query.append("amenities", filters.amenities.join(","));
                if (filters.sort) query.append("sort", filters.sort);

                const response = await api.get(
                    `/properties?${query.toString()}`
                );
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
        filters.amenities.join(","),
    ]);

    return { properties, loading, error };
}
