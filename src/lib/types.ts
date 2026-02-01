// Package type for internet packages
export interface Package {
    id: string;
    name: string;
    speed_mbps: number;
    price: number;
    features: string[];
    is_popular?: boolean;
    created_at: string;
}
