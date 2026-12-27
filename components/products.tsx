import Link from 'next/link'
import { products, type Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/producten/${product.slug}`} className="product">
      <img src={product.image} width={900} height={900} loading="lazy" alt={product.alt} />
      <span className="product-naam">{product.title}</span>
      <span className="product-type">{product.name}</span>
      <span className="product-tekst">{product.shortDescription}</span>
      <span className="product-prijs">€ {product.priceEuros}</span>
    </Link>
  )
}

export function Products() {
  return (
    <section id="producten" className="producten" aria-labelledby="producten-kop">
      <div className="wrap">
        <div className="kop-rij">
          <h2 id="producten-kop">Producten</h2>
          <p>Prijzen zijn inclusief btw. U bestelt via WhatsApp en Abdullah spreekt met u af wanneer hij komt.</p>
        </div>
        <div className="product-rij">
          {products.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </div>
    </section>
  )
}
