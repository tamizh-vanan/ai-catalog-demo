import AIChat from "@/components/AIChat";

export default function Home({ params }: any) {
  return (
    <div>
      <h1>Welcome ({params.locale})</h1>
      <AIChat />
    </div>
  );
}
