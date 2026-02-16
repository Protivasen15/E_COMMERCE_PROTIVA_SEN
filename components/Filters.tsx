'use client'

interface Props {
    setMinPrice: (val: number) => void
    setMinRating: (val: number) => void
    setSort: (val: string) => void
}

export default function Filters({ setMinPrice, setMinRating, setSort }: Props) {
    return (
        <div className="flex flex-wrap gap-4 mb-6">
            <input
                type="number"
                placeholder="Min Price"
                onChange={e => setMinPrice(Number(e.target.value))}
                className="border p-2 rounded"
            />

            <input
                type="number"
                placeholder="Min Rating"
                onChange={e => setMinRating(Number(e.target.value))}
                className="border p-2 rounded"
            />

            <select
                onChange={e => setSort(e.target.value)}
                className="border p-2 rounded"
            >
                <option value="">Sort By</option>
                <option value="price">Price</option>
                <option value="name">Name</option>
            </select>
        </div>
    )
}
