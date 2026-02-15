import Link from "next/link";

export default function Navbar({ locale }: { locale: string }) {
  return (
    <nav style={{ display: "flex", gap: 20 }}>
      <Link href={`/${locale}`}>Home</Link>
      <Link href={`/${locale}/products`}>Products</Link>
      <Link href={`/${locale}/quote`}>Quote</Link>
      <Link href={`/${locale}/admin`}>Admin</Link>
    </nav>
  );
}
