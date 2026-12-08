function Card({ title, children }) {
  return (
    <section className="rounded-lg bg-white p-5 shadow">
      <h2 className="mb-3 text-lg font-semibold text-blue-700">{title}</h2>
      {children}
    </section>
  )
}

export default Card
