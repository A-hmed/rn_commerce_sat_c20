import {Metadata} from "./MetaData.ts";

export interface CategoriesResponse {
    results: number
    metadata: Metadata
    data: Category[]
}


///Can be used for category - sub category - brand
export interface Category {
    _id?: string;
    name: string;
    image: string;
    category?: string;
}

export const mockCategories: Category[] = [
    {
        _id: "65f1a2b3c4d5e6f7a8b9c001",
        name: "Electronics",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500"
    },
    {
        _id: "65f1a2b3c4d5e6f7a8b9c002",
        name: "Men's Fashion",
        image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=500"
    },
    {
        _id: "65f1a2b3c4d5e6f7a8b9c003",
        name: "Women's Fashion",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
    },
    {
        _id: "65f1a2b3c4d5e6f7a8b9c004",
        name: "Home & Kitchen",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500"
    },
    {
        _id: "65f1a2b3c4d5e6f7a8b9c005",
        name: "Books & Stationery",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500"
    },
    {
        _id: "65f1a2b3c4d5e6f7a8b9c006",
        name: "Sports & Outdoors",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500"
    },
    {
        _id: "65f1a2b3c4d5e6fsd7a8b9c006",
        name: "Test",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500"
    }
];