import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui/button";

export default function NotFoundPage() {
  return (
    <main>
      <PageHero eyebrow="404 · The trail went quiet" title="This page isn’t" accent="on this map." visual="orbit" description="The link may have changed, or this path doesn’t exist. Let’s get you back to the journey." />
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-4 py-12 sm:px-6 lg:px-8">
        <Button asChild><Link to="/"><Home size={14} /> Home</Link></Button>
        <Button asChild variant="soft"><Link to="/projects"><ArrowLeft size={14} /> Explore projects</Link></Button>
      </div>
    </main>
  );
}
