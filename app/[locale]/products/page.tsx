import ProductCard from "@/components/ProductCard";

async function getProducts() {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store"
  });
  return res.json();
}

export default async function Products({ params }: any) {
  const products = await getProducts();

  return (
    <div>
      <h1>Products</h1>
      {products.map((p: any) => (
        <ProductCard
          key={p._id}
          product={p}
          locale={params.locale}
        />
      ))}
    </div>
  );
}
