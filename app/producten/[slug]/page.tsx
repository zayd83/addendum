import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ProductCard } from '@/components/products'
import { ProductOrderForm } from '@/components/product-order-form'
import { products, getProductBySlug, getOtherProducts } from '@/lib/products'
import { whatsapp } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug((await params).slug)
  if (!product) return {}
  const title = `${product.title}: ${product.name}`
  return {
    title,
    description: `${product.shortDescription} € ${product.priceEuros} incl. btw. Installatie door Abdullah van Addendum.`,
    alternates: { canonical: `/producten/${product.slug}` },
    openGraph: { title, description: product.shortDescription, images: ['/og.jpg'], locale: 'nl_NL', type: 'website' },
  }
}

export default async function ProductPage({ params }: Props) {
  const product = getProductBySlug((await params).slug)
  if (!product) notFound()

  return (
    <>
      <Header />
      <main id="inhoud">
        <div className="wrap kruimel"><a href="/#producten">Alle producten</a></div>
        <section className="wrap detail">
          <div className="detail-foto"><img src={product.image} width={900} height={900} alt={product.alt} fetchPriority="high" /></div>
          <div>
            <h1>{product.title}</h1>
            <p className="product-type">{product.name}</p>
            <p className="detail-prijs">€ {product.priceEuros} <small>incl. btw</small></p>
            <p className="intro">{product.shortDescription}</p>
            <div className="knoppen">
              <a className="btn" href="#bestellen">Bestellen</a>
              <a className="btn btn-licht" href={whatsapp(`Hallo Abdullah, ik heb een vraag over de ${product.name}.`)} target="_blank" rel="noopener noreferrer">Stel een vraag via WhatsApp</a>
            </div>
          </div>
        </section>
        <section className="wrap detail-info">
          <div>
            <h2>Wat u eraan heeft</h2>
            {product.longDescription.split('\n\n').map((t) => <p key={t}>{t}</p>)}
          </div>
          <div>
            <h2>Specificaties</h2>
            <dl className="specs">
              {product.specs.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
            </dl>
          </div>
        </section>
        <section id="bestellen" className="bestel-vlak">
          <div className="wrap bestel-in">
            <h2>Bestellen</h2>
            <ProductOrderForm product={product} />
          </div>
        </section>
        <section className="wrap anders">
          <h2>Andere producten</h2>
          <div className="product-rij drie">{getOtherProducts(product.slug).map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </section>
      </main>
      <Footer />
    </>
  )
}
