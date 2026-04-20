import Link from 'next/link'

async function getUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store',
  })

  return res.json()
}

export default async function UsersPage() {
  const users = await getUsers()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Users (SSR)</h1>

      <div className="space-y-4">
        {users.map((user: any) => (
          <div key={user.id} className="border rounded-lg p-4">
            <h2 className="font-semibold">{user.name}</h2>
            <p>{user.email}</p>

            <Link
              href={`/users/${user.id}`}
              className="text-blue-500 underline"
            >
              პროფილი
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}