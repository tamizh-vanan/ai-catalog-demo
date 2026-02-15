export default function ProductCard({ product, locale }: any) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 10 }}>
      <h3>{product.title[locale]}</h3>
      <p>{product.description[locale]}</p>
      <p>${product.price}</p>
      {product.featured && <strong>⭐ Featured</strong>}
    </div>
  );
}
