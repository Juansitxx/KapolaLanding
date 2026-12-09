import { menu } from "@/data/menu";
import { baseUrl, site } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/menu/product-card";

// Rich results de precio en Google. Se derivan de `menu`, nunca se duplican a mano,
// y los `@id`/`url` apuntan al ancla real que renderiza la lista (`#producto-<id>`).
// `badge` solo se usa para ediciones limitadas, de ahi el mapeo de `availability`.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `Menu ${site.name}`,
  itemListElement: menu.map((product, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      "@id": `${baseUrl()}/#producto-${product.id}`,
      name: product.name,
      description: product.detail,
      image: `${baseUrl()}${product.image.src}`,
      brand: { "@type": "Brand", name: site.name },
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "COP",
        availability: product.badge
          ? "https://schema.org/LimitedAvailability"
          : "https://schema.org/InStock",
        url: `${baseUrl()}/#producto-${product.id}`,
        seller: { "@id": `${baseUrl()}/#kapola` },
      },
    },
  })),
};

const steps = [
  "Agrega tus galletas al pedido",
  "Pon tu nombre y dirección",
  "Lo confirmamos por WhatsApp y te lo llevamos",
];

export function MenuSection() {
  return (
    <section id="menu" className="relative bg-blush section-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="candy-title text-5xl sm:text-6xl">El menú</h2>
        </Reveal>

        <Reveal delay={0.05}>
          <ol className="mx-auto mt-10 grid max-w-4xl gap-6 rounded-[2rem] bg-cream px-6 py-7 sm:grid-cols-3 sm:gap-8 sm:px-10">
            {steps.map((step, i) => (
              <li
                key={step}
                className="flex items-baseline gap-3 sm:flex-col sm:items-start sm:gap-3"
              >
                <span className="candy-numeral shrink-0 text-4xl sm:text-5xl">0{i + 1}</span>
                <span className="text-sm leading-snug font-bold text-ink sm:text-base">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((product, i) => (
            <li
              key={product.id}
              id={`producto-${product.id}`}
              className={product.featured ? "sm:col-span-2 lg:col-span-3" : undefined}
            >
              <Reveal className="h-full" delay={Math.min(i, 3) * 0.05}>
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
