import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { SEARCH_CONFIG } from "@portfolio/common";
import { SearchInput } from "@portfolio/common/client";
import type { SearchResponse } from "../../api-types";
import { searchPortfolio } from "../../services/portfolioApi";

type SearchState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; response: SearchResponse }
  | { status: "error"; message: string };

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return "Search is unavailable right now. Please try again.";
}

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [input, setInput] = useState(query);
  const [state, setState] = useState<SearchState>({ status: "idle" });

  useEffect(() => {
    setInput(query);
  }, [query]);

  useEffect(() => {
    let active = true;
    const normalizedQuery = query.trim();

    if (normalizedQuery.length < SEARCH_CONFIG.minQueryLength) {
      setState({ status: "idle" });
      return () => {
        active = false;
      };
    }

    if (normalizedQuery.length > SEARCH_CONFIG.maxQueryLength) {
      setState({
        status: "error",
        message: `Search terms must be no more than ${SEARCH_CONFIG.maxQueryLength} characters.`,
      });
      return () => {
        active = false;
      };
    }

    setState({ status: "loading" });
    searchPortfolio(normalizedQuery)
      .then((response) => {
        if (active) setState({ status: "success", response });
      })
      .catch((error: unknown) => {
        if (active) setState({ status: "error", message: getErrorMessage(error) });
      });

    return () => {
      active = false;
    };
  }, [query]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedInput = input.trim();
    setSearchParams(normalizedInput ? { q: normalizedInput } : {});
  }

  const results = state.status === "success" ? state.response.results : [];

  return (
    <main>
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--page-accent)]">Portfolio search</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--page-fg)] sm:text-5xl">Search the portfolio.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--page-muted)]">
          Search projects, skills, experience, education, certifications, and achievements.
        </p>

        <form onSubmit={handleSubmit} role="search" className="mt-8 flex gap-2 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-2">
          <SearchInput
            id="search-page-query"
            label="Search portfolio"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            minLength={SEARCH_CONFIG.minQueryLength}
            maxLength={SEARCH_CONFIG.maxQueryLength}
            placeholder="Try “GraphQL” or “machine learning”"
            className="min-w-0 flex-1 rounded-xl bg-transparent px-3 text-sm text-[var(--page-fg)] outline-none placeholder:text-[var(--page-muted)]"
          />
          <button type="submit" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[var(--page-fg)] px-4 text-sm font-semibold text-[var(--page-bg)] transition hover:opacity-80">
            <Search size={16} aria-hidden="true" />
            Search
          </button>
        </form>

        <div className="mt-8" aria-live="polite" aria-atomic="true">
          {query.length === 1 && <p className="text-sm text-[var(--page-muted)]">Enter at least 2 characters to search.</p>}
          {state.status === "loading" && <p className="text-sm text-[var(--page-muted)]">Searching the portfolio…</p>}
          {state.status === "error" && <p className="text-sm text-[var(--page-muted)]">{state.message}</p>}
          {state.status === "success" && (
            <>
              {state.response.source === "rest" && (
                <p className="mb-5 text-sm text-[var(--page-muted)]">GraphQL search is unavailable; showing results from the REST backup.</p>
              )}
              {state.response.source === "local" && (
                <p className="mb-5 text-sm text-[var(--page-muted)]">Remote search is unavailable; showing saved portfolio content.</p>
              )}
              {results.length === 0 ? (
                <p className="text-sm text-[var(--page-muted)]">No results found for “{query}”.</p>
              ) : (
                <>
                  <p className="mb-4 text-sm text-[var(--page-muted)]">
                    {results.length} {results.length === 1 ? "result" : "results"} for “{query}”
                  </p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {results.map((result) => (
                      <li key={`${result.type}-${result.title}-${result.link}`}>
                        <Link
                          to={result.link}
                          className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-[var(--page-border)] bg-[var(--page-panel)] p-5 transition hover:border-[var(--page-accent)]"
                        >
                          <span>
                            <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--page-accent)]">{result.type}</span>
                            <span className="mt-2 block font-semibold text-[var(--page-fg)]">{result.title}</span>
                            <span className="mt-1 block text-sm leading-6 text-[var(--page-muted)]">{result.desc}</span>
                          </span>
                          <ArrowUpRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-[var(--page-muted)] transition group-hover:text-[var(--page-accent)]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}
