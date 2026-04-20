import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts')
  const posts = await res.json()

  return posts.slice(0, 10).map((post: any) => ({
    id: post.id.toString(),
  }))
}

async function getPost(id: string) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    {
      cache: 'force-cache',
    }
  )

  if (!res.ok) return null

  return res.json()
}

export default async function BlogDetailsPage({
  params,
}: {
  params: { id: string }
}) {
  const post = await getPost(params.id)

  if (!post) {
    notFound()
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p>{post.body}</p>
    </div>
  )
}