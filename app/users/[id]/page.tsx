async function getUser(id: string) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    {
      cache: 'no-store',
    }
  )

  return res.json()
}

export default async function UserDetailsPage({
  params,
}: {
  params: { id: string }
}) {
  const user = await getUser(params.id)

  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-bold">{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
    </div>
  )
}