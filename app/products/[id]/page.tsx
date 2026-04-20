async function getProduct(id: string) {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    next: { revalidate: 60 },
  })

  return res.json()
}

export default async function ProductDetailsPage({
  params,
}: {
  params: { id: string }
}) {
  const product = await getProduct(params.id)

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <img
        src={product.image}
        alt={product.title}
        className="w-48 h-48 object-contain"
      />
      <p>{product.description}</p>
      <p className="font-semibold">${product.price}</p>
    </div>
  )
}