import Link from 'next/link'

async function getProducts() {
  const res = await fetch('https://fakestoreapi.com/products', {
    next: { revalidate: 60 },
  })

  return res.json()
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Products (ISR)</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product: any) => (
          <div key={product.id} className="border rounded-xl p-4">
            <h2 className="font-semibold mb-2">{product.title}</h2>
            <p className="mb-2">${product.price}</p>

            <Link
              href={`/products/${product.id}`}
              className="text-blue-500 underline"
            >
              ნახვა
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}