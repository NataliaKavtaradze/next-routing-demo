export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Blog Section</h2>
      {children}
    </section>
  )
}