'use client'

import { Product } from '@/types/product'
import { useDispatch } from 'react-redux'
import { addToCart } from '@/redux/cartSlice'

export default function ProductCard({ product }: { product: Product }) {
    const dispatch = useDispatch()

    return (
        <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <img
                src={product.image}
                alt={product.title}
                className="h-40 mx-auto object-contain"
            />

            <h2 className="font-semibold mt-3 line-clamp-2">
                {product.title}
            </h2>

            <p className="text-lg font-bold mt-2">
                ${product.price}
            </p>

            <button
                onClick={() => dispatch(addToCart(product))}
                className="mt-3 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
                Add to Cart
            </button>
        </div>
    )
}
