import Navbar from "@/components/Navbar";

export default function LocaleLayout({
  children,
  params
}: any) {
  return (
    <div>
      <Navbar locale={params.locale} />
      {children}
    </div>
  );
}
