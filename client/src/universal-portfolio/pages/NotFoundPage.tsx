import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Button } from "../components/ui/button";

export default function NotFoundPage() {
  return (
    <main>
      <PageHero eyebrow="404 · Page not found" title="This page" accent="is unavailable." visual="orbit" description="The link may have changed, or this page may no longer be available. Return to the portfolio or view selected projects." />
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-3 px-4 py-12 sm:px-6 lg:px-8">
        <Button asChild><Link to="/"><Home size={14} /> Home</Link></Button>
        <Button asChild variant="soft"><Link to="/projects"><ArrowLeft size={14} /> View projects</Link></Button>
      </div>
    </main>
  );
}
