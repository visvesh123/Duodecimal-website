export function PageIntro({
  title,
  lede,
  image = "/media/hero-lights.jpg",
}: {
  title: string
  lede: string
  image?: string
}) {
  return (
    <header className="page-hero" style={{ ["--hero" as string]: `url("${image}")` }}>
      <div className="wrap">
        <h1>{title}</h1>
        <p>{lede}</p>
      </div>
    </header>
  )
}
