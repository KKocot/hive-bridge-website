import { createSignal, Show } from "solid-js";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#wallets", label: "Wallets" },
  { href: "#tokens", label: "Tokens" },
  { href: "#security", label: "Security" },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = createSignal(false);

  const toggle = () => setIsOpen(!isOpen());
  const close = () => setIsOpen(false);

  return (
    <div class="lg:hidden">
      <button
        onClick={toggle}
        aria-label={isOpen() ? "Close menu" : "Open menu"}
        aria-expanded={isOpen()}
        class="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-accent"
      >
        <Show
          when={isOpen()}
          fallback={
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          }
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="6" y1="18" x2="18" y2="6" />
          </svg>
        </Show>
      </button>

      <Show when={isOpen()}>
        <div
          class="fixed inset-0 z-40 bg-bg-primary/95 backdrop-blur-xl"
          onClick={close}
        >
          <nav
            class="flex h-full flex-col items-center justify-center gap-8"
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link) => (
              <a
                href={link.href}
                onClick={close}
                class="text-2xl font-semibold text-text-secondary transition-colors hover:text-text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              class="mt-4 rounded-xl bg-accent px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Launch App
            </a>
          </nav>
        </div>
      </Show>
    </div>
  );
}
