import { siteConfig } from "@/config/site";

// Foundation stub � replaced when website implementation is approved.
export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center p-8">
      <h1 className="text-2xl">{siteConfig.name}</h1>
    </main>
  );
}
