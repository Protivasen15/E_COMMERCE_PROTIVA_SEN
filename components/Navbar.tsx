'use client'

import Link from 'next/link'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'

export default function Navbar() {
    const cartItems = useSelector((state: RootState) => state.cart.items)

    return (
        <nav className="bg-black text-white p-4 flex justify-between">
            <Link href="/" className="text-xl font-bold">
                E-Commerce
            </Link>

            <Link href="/cart">
                Cart ({cartItems.length})
            </Link>
        </nav>
    )
}
