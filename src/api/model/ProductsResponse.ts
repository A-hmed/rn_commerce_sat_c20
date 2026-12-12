import {Category} from "./CategoriesResponse.ts";
import {Metadata} from "./MetaData.ts";

export interface ProductsResponse {
    results: number
    metadata: Metadata
    data: Product[]
}

export interface Product {
    sold: number;
    images: string[];
    subcategory: Category[];
    ratingsQuantity: number;
    _id: string;
    title: string;
    slug: string;
    description: string;
    quantity: number;
    price: number;
    imageCover: string;
    category: Category;
    brand: Category;
    ratingsAverage: number;
    createdAt: string;
    updatedAt: string;
    id: string;
    priceAfterDiscount?: number;
    availableColors?: any[];
}

export const mockProducts: Product[] = [
    {
        _id: "6428eb43dc1175abc65ca0b3",
        id: "6428eb43dc1175abc65ca0b3",
        title: "Woman Shawl",
        slug: "woman-shawl",
        description: "Material Polyester Blend. Colour Name Multicolour. Department Women.",
        quantity: 225,
        sold: 1450,
        price: 190,
        priceAfterDiscount: 149,
        imageCover: "https://ecommerce.routemisr.com/Route-Academy-products/1680403397402-cover.jpeg",
        images: [
            "https://ecommerce.routemisr.com/Route-Academy-products/1680403397482-1.jpeg",
            "https://ecommerce.routemisr.com/Route-Academy-products/1680403397482-2.jpeg",
            "https://ecommerce.routemisr.com/Route-Academy-products/1680403397483-3.jpeg"
        ],
        category: {
            _id: "6439d58a0049ad0b52b9003f",
            name: "Women's Fashion",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg"
        },
        subcategory: [
            {
                _id: "6407f1bcb575d3b90bf95797",
                name: "Women's Clothing",
                image: ""
            }
        ],
        brand: {
            _id: "64089bbe24b25627a253158b",
            name: "DeFacto",
            image: "https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png"
        },
        ratingsAverage: 4.8,
        ratingsQuantity: 18,
        availableColors: ["#D32F2F", "#1976D2", "#388E3C"],
        createdAt: "2023-04-02T02:43:15.400Z",
        updatedAt: "2023-04-02T02:43:15.400Z"
    },
    {
        _id: "6428ead5dc1175abc65ca0ad",
        id: "6428ead5dc1175abc65ca0ad",
        title: "Relaxed Fit Knitted Joggers",
        slug: "relaxed-fit-knitted-joggers",
        description: "Colour Name Black. Department Women. Material Cotton Blend.",
        quantity: 120,
        sold: 890,
        price: 499,
        imageCover: "https://ecommerce.routemisr.com/Route-Academy-products/1680403266739-cover.jpeg",
        images: [
            "https://ecommerce.routemisr.com/Route-Academy-products/1680403266805-1.jpeg",
            "https://ecommerce.routemisr.com/Route-Academy-products/1680403266806-2.jpeg"
        ],
        category: {
            _id: "6439d58a0049ad0b52b9003f",
            name: "Women's Fashion",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511818071.jpeg"
        },
        subcategory: [
            {
                _id: "6407f1bcb575d3b90bf95797",
                name: "Women's Clothing",
                image: ""
            }
        ],
        brand: {
            _id: "64089bbe24b25627a253158b",
            name: "DeFacto",
            image: "https://ecommerce.routemisr.com/Route-Academy-brands/1678285758109.png"
        },
        ratingsAverage: 4.5,
        ratingsQuantity: 12,
        availableColors: ["#000000", "#757575"],
        createdAt: "2023-04-02T02:41:25.120Z",
        updatedAt: "2023-04-02T02:41:25.120Z"
    },
    {
        _id: "6428e997dc1175abc65ca0a1",
        id: "6428e997dc1175abc65ca0a1",
        title: "Logo T-Shirt Green",
        slug: "logo-t-shirt-green",
        description: "Soft cotton crew neck t-shirt with front chest logo print.",
        quantity: 310,
        sold: 2100,
        price: 379,
        priceAfterDiscount: 299,
        imageCover: "https://ecommerce.routemisr.com/Route-Academy-products/1680402838276-cover.jpeg",
        images: [
            "https://ecommerce.routemisr.com/Route-Academy-products/1680402838330-1.jpeg",
            "https://ecommerce.routemisr.com/Route-Academy-products/1680402838331-2.jpeg"
        ],
        category: {
            _id: "6439d5b90049ad0b52b90048",
            name: "Men's Fashion",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511865180.jpeg"
        },
        subcategory: [
            {
                _id: "6407f243b575d3b90bf957ac",
                name: "Men's Clothing",
                image: ""
            }
        ],
        brand: {
            _id: "64089d5c24b25627a253159f",
            name: "LC Waikiki",
            image: "https://ecommerce.routemisr.com/Route-Academy-brands/1678286172219.png"
        },
        ratingsAverage: 4.3,
        ratingsQuantity: 24,
        createdAt: "2023-04-02T02:36:07.850Z",
        updatedAt: "2023-04-02T02:36:07.850Z"
    },
    {
        _id: "6428de2adc1175abc65ca05b",
        id: "6428de2adc1175abc65ca05b",
        title: "Archer VR300 AC1200 Wireless Dual Band Router",
        slug: "archer-vr300-ac1200-wireless-dual-band-router",
        description: "Superfast Wi-Fi up to 1.2Gbps, 300Mbps on 2.4GHz and 867Mbps on 5GHz.",
        quantity: 85,
        sold: 640,
        price: 1699,
        priceAfterDiscount: 1450,
        imageCover: "https://ecommerce.routemisr.com/Route-Academy-products/1680399913757-cover.jpeg",
        images: [
            "https://ecommerce.routemisr.com/Route-Academy-products/1680399913850-1.jpeg",
            "https://ecommerce.routemisr.com/Route-Academy-products/1680399913851-2.jpeg"
        ],
        category: {
            _id: "6439d2d167d9aa4ca970649f",
            name: "Electronics",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511121316.png"
        },
        subcategory: [
            {
                _id: "6407f3a8b575d3b90bf957e2",
                name: "Networking Products",
                image: ""
            }
        ],
        brand: {
            _id: "64089fe824b25627a25315d1",
            name: "TP-Link",
            image: "https://ecommerce.routemisr.com/Route-Academy-brands/1678286824747.png"
        },
        ratingsAverage: 4.7,
        ratingsQuantity: 42,
        createdAt: "2023-04-02T01:47:22.300Z",
        updatedAt: "2023-04-02T01:47:22.300Z"
    },
    {
        _id: "6428cbd5dc1175abc65ca037",
        id: "6428cbd5dc1175abc65ca037",
        title: "Victus 15-FA0031DX Gaming Laptop",
        slug: "victus-15-fa0031dx-gaming-laptop",
        description: "12th Gen Intel Core i5-12450H, 8GB RAM, 512GB SSD, NVIDIA GeForce GTX 1650 4GB, 15.6 FHD.",
        quantity: 30,
        sold: 315,
        price: 29999,
        imageCover: "https://ecommerce.routemisr.com/Route-Academy-products/1680395220407-cover.jpeg",
        images: [
            "https://ecommerce.routemisr.com/Route-Academy-products/1680395220690-1.jpeg",
            "https://ecommerce.routemisr.com/Route-Academy-products/1680395220693-2.jpeg"
        ],
        category: {
            _id: "6439d2d167d9aa4ca970649f",
            name: "Electronics",
            image: "https://ecommerce.routemisr.com/Route-Academy-categories/1681511121316.png"
        },
        subcategory: [
            {
                _id: "6407f39bb575d3b90bf957df",
                name: "Laptops & Accessories",
                image: ""
            }
        ],
        brand: {
            _id: "64089f8b24b25627a25315c1",
            name: "HP",
            image: "https://ecommerce.routemisr.com/Route-Academy-brands/1678286731400.png"
        },
        ratingsAverage: 4.9,
        ratingsQuantity: 31,
        createdAt: "2023-04-02T00:29:09.100Z",
        updatedAt: "2023-04-02T00:29:09.100Z"
    }
];
