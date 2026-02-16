'use client'

import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/redux/store'
import { removeFromCart, updateQuantity } from '@/redux/cartSlice'
import Link from 'next/link'

export default function CartPage() {
    const dispatch = useDispatch()
    const items = useSelector((state: RootState) => state.cart.items)

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )

    if (items.length === 0) {
        return (
            <div className="text-center mt-20">
                <h1 className="text-3xl font-bold mb-4">Your Cart is Empty 🛒</h1>
                <Link
                    href="/"
                    className="bg-blue-600 text-white px-6 py-3 rounded"
                >
                    Continue Shopping
                </Link>
            </div>
        )
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Cart</h1>

            <table className="w-full border">
                <thead>
                    <tr className="border-b">
                        <th>Product</th>
                        <th>Price</th>
                        <th>Qty</th>
                        <th>Total</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    {items.map(item => (
                        <tr key={item.id} className="border-b text-center">
                            <td>{item.title}</td>
                            <td>${item.price}</td>
                            <td>
                                <input
                                    type="number"
                                    value={item.quantity}
                                    onChange={e =>
                                        dispatch(
                                            updateQuantity({
                                                id: item.id,
                                                quantity: Number(e.target.value),
                                            })
                                        )
                                    }
                                    className="w-16 border p-1"
                                />
                            </td>
                            <td>${item.price * item.quantity}</td>
                            <td>
                                <button
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                    className="text-red-600"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h2 className="text-xl font-bold mt-6">
                Total: ${total.toFixed(2)}
            </h2>
        </div>
    )
}
