import { useRef, useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, MoveUpRight, Search, ShieldCheck, X } from "lucide-react";
import { SEARCH_CONFIG } from "@portfolio/common";
import { SearchInput } from "@portfolio/common/client";
import { navigation } from "../data/portfolio";
import { Button } from "./ui/button";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const openedAtPathname = useRef(location.pathname);

  // Only the signed-in owner sees the Admin links. Sign in by visiting /admin.
  const signedIn = Boolean(window.localStorage.getItem("token"));
  const adminPath = "/admin/dashboard";
  const onAdmin = location.pathname.startsWith("/admin");

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formQuery = new FormData(event.currentTarget).get("q");
    if (typeof formQuery !== "string") return;
    const query = formQuery.trim();
    if (query.length < 2) return;
    navigate({ pathname: "/search", search: `?${new URLSearchParams({ q: query }).toString()}` });
  }

  function handleMenuOpenChange(open: boolean) {
    if (open) openedAtPathname.current = location.pathname;
    setMenuOpen(open);
  }

  return (
    <Dialog.Root open={menuOpen} onOpenChange={handleMenuOpenChange}>
    <header className="sticky top-0 z-50 border-b border-[var(--page-border)] bg-[var(--page-bg)]/80 backdrop-blur-xl transition-colors duration-[1500ms]">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-nowrap items-center justify-between gap-x-3 px-3 py-3 sm:px-4 lg:px-8">
        <Link to="/" className="group flex shrink-0 items-center gap-2.5 font-semibold tracking-tight text-[var(--page-fg)]" onClick={() => setMenuOpen(false)}>
          <span className="grid size-9 place-items-center rounded-xl bg-[var(--page-fg)] text-xs font-bold text-[var(--page-bg)] transition-transform group-hover:rotate-6">MT</span>
          <span className="hidden text-sm sm:inline xl:hidden 2xl:inline">Mahammad Tarik</span>
        </Link>
        <nav aria-label="Header navigation" className="hidden min-w-0 flex-1 flex-nowrap items-center justify-center gap-x-0.5 whitespace-nowrap xl:flex">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={({ isActive }) => `shrink-0 rounded-lg px-1 py-2 text-[11px] font-medium transition xl:px-1.5 xl:text-xs hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent)] ${isActive ? "text-[var(--page-accent)]" : "text-[var(--page-muted)]"}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <form onSubmit={handleSearchSubmit} role="search" className="flex h-10 min-w-0 max-w-[190px] flex-1 items-center rounded-xl border border-[var(--page-border)] bg-[var(--page-panel)] pl-3 pr-1.5">
            <SearchInput
              id="global-portfolio-search"
              label="Search portfolio"
              name="q"
              minLength={SEARCH_CONFIG.minQueryLength}
              maxLength={SEARCH_CONFIG.maxQueryLength}
              placeholder="Search"
              className="min-w-0 flex-1 bg-transparent text-xs text-[var(--page-fg)] outline-none placeholder:text-[var(--page-muted)]"
            />
            <button type="submit" aria-label="Submit portfolio search" className="grid size-8 shrink-0 place-items-center rounded-lg text-[var(--page-muted)] transition hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent)]">
              <Search size={16} aria-hidden="true" />
            </button>
          </form>
          <ThemeSwitcher />
          {signedIn && (
          <Link to={adminPath} aria-label="Admin" title="Admin" aria-current={onAdmin ? "page" : undefined}
            className={`grid size-10 shrink-0 place-items-center rounded-xl border transition hover:bg-[var(--page-accent-soft)] ${onAdmin ? "border-[var(--page-accent)] bg-[var(--page-accent-soft)] text-[var(--page-accent)]" : "border-[var(--page-border)] text-[var(--page-fg)]"}`}>
            <ShieldCheck size={18} aria-hidden="true" />
          </Link>
          )}
          <Dialog.Trigger asChild>
            <button type="button" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--page-border)] px-2.5 text-sm font-semibold text-[var(--page-fg)] transition hover:bg-[var(--page-accent-soft)] sm:px-4" aria-label="Open navigation">
              <Menu size={19} aria-hidden="true" /><span className="hidden sm:inline">Menu</span>
            </button>
          </Dialog.Trigger>
        </div>
      </div>
    </header>
    <div ref={setPortalContainer} />
    <Dialog.Portal container={portalContainer}>
      <Dialog.Overlay className="fixed inset-0 z-[70] bg-slate-950/55 backdrop-blur-sm data-[state=open]:animate-backdrop-in data-[state=closed]:animate-backdrop-in data-[state=closed]:[animation-direction:reverse] motion-off:animate-none" />
      <Dialog.Content
        onCloseAutoFocus={(event) => {
          if (location.pathname !== openedAtPathname.current) event.preventDefault();
        }}
        className="fixed inset-y-0 right-0 z-[80] flex h-dvh w-[calc(100%-16px)] max-w-sm flex-col overflow-y-auto overscroll-contain border-l border-[var(--page-border)] bg-[var(--page-bg)] p-6 text-[var(--page-fg)] shadow-2xl data-[state=open]:animate-sidebar-in data-[state=closed]:animate-sidebar-out motion-off:animate-none"
      >
        <div className="flex items-center justify-between gap-4">
          <Dialog.Title className="text-lg font-semibold">Portfolio navigation</Dialog.Title>
          <Dialog.Close asChild>
            <button type="button" aria-label="Close navigation" className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--page-border)] transition hover:bg-[var(--page-accent-soft)]"><X size={19} aria-hidden="true" /></button>
          </Dialog.Close>
        </div>
        <Dialog.Description className="mt-2 text-xs leading-6 text-[var(--page-muted)]">Select a section of the portfolio.</Dialog.Description>
        <nav className="my-6 flex flex-col gap-1" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-[var(--page-accent-soft)] hover:text-[var(--page-accent)] ${isActive ? "bg-[var(--page-accent-soft)] text-[var(--page-accent)]" : "text-[var(--page-muted)]"}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto flex flex-col items-start gap-5 border-t border-[var(--page-border)] pt-5">
          <ThemeSwitcher />
{signedIn && <Link to={adminPath} onClick={() => setMenuOpen(false)} className="flex w-full items-center gap-2 rounded-xl border border-[var(--page-border)] px-4 py-3 text-sm font-medium transition hover:bg-[var(--page-accent-soft)]"><ShieldCheck size={16} aria-hidden="true" /> Admin</Link>}
          <Button asChild size="sm">
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact me <MoveUpRight size={14} aria-hidden="true" /></Link>
          </Button>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
    </Dialog.Root>
  );
}
