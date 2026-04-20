import Link from 'next/link'

async function getPosts() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    cache: 'force-cache',
  })

  return res.json()
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Blog Posts (SSG)</h1>

      {posts.slice(0, 10).map((post: any) => (
        <div key={post.id} className="border p-4 rounded-lg">
          <h2 className="font-semibold">{post.title}</h2>

          <Link
            href={`/blog/${post.id}`}
            className="text-blue-500 underline"
          >
            დეტალურად
          </Link>
        </div>
      ))}
    </div>
  )
}