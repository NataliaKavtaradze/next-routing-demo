import './globals.css'
import Link from 'next/link'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="p-4 bg-slate-900 text-white flex gap-4">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/products">Products</Link>
          <Link href="/users">Users</Link>
        </header>

        <main className="p-6">{children}</main>
      </body>
    </html>
  )
}