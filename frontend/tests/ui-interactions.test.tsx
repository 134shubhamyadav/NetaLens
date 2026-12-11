import { describe, test, expect, beforeAll, afterEach, mock } from 'bun:test';
import { Window } from 'happy-dom';
import React, { act } from 'react';
import type { Root } from 'react-dom/client';

// 1. Bootstrap happy-dom browser environment BEFORE loading client components
const happyWindow = new Window({ url: 'http://localhost:3000/' });

const g = globalThis as unknown as Record<string, unknown>;
g.IS_REACT_ACT_ENVIRONMENT = true;
g.window = happyWindow;
g.document = happyWindow.document;
g.navigator = happyWindow.navigator;
g.HTMLElement = happyWindow.HTMLElement;
g.SVGElement = happyWindow.SVGElement;
g.Element = happyWindow.Element;
g.Node = happyWindow.Node;
g.Event = happyWindow.Event;
g.MouseEvent = happyWindow.MouseEvent;
g.KeyboardEvent = happyWindow.KeyboardEvent;
g.CustomEvent = happyWindow.CustomEvent;
g.HTMLInputElement = happyWindow.HTMLInputElement;
g.HTMLTextAreaElement = happyWindow.HTMLTextAreaElement;
g.HTMLSelectElement = happyWindow.HTMLSelectElement;
g.HTMLButtonElement = happyWindow.HTMLButtonElement;
g.MutationObserver = happyWindow.MutationObserver;
g.DOMException = happyWindow.DOMException;
g.localStorage = happyWindow.localStorage;
g.sessionStorage = happyWindow.sessionStorage;
g.getComputedStyle = happyWindow.getComputedStyle.bind(happyWindow);
g.requestAnimationFrame = (cb: FrameRequestCallback) =>
  setTimeout(() => cb(Date.now()), 16) as unknown as number;
g.cancelAnimationFrame = (id: number) => clearTimeout(id);

if (typeof happyWindow.scrollTo !== 'function') {
  (happyWindow as unknown as { scrollTo: () => void }).scrollTo = () => {};
} else {
  (happyWindow as unknown as { scrollTo: () => void }).scrollTo = () => {};
}

// Track router pushes across tests
const pushedRoutes: string[] = [];
let mockPathname = '/';
let mockSearchParams = new URLSearchParams();
let mockParams: Record<string, string> = { slug: 'narendra-modi' };

mock.module('next/navigation', () => ({
  useRouter: () => ({
    push: (href: string) => {
      pushedRoutes.push(href);
    },
    replace: (href: string) => {
      pushedRoutes.push(href);
    },
    prefetch: () => Promise.resolve(),
    back: () => {}
  }),
  usePathname: () => mockPathname,
  useSearchParams: () => mockSearchParams,
  useParams: () => mockParams
}));

mock.module('next/link', () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => React.createElement('a', { href: typeof href === 'string' ? href : String(href), ...rest }, children)
}));

// Dynamic imports AFTER DOM + Next.js mocks are registered
const { createRoot } = await import('react-dom/client');
const { ThemeProvider } = await import('../src/lib/theme');
const { Header } = await import('../src/components/Header');
const { AccessibilityWidget } = await import('../src/components/AccessibilityWidget');
const { AnimatedTransitionPanel } = await import('../src/components/MotionPrimitives');
const { NationalRepresentativesBreakdown } = await import(
  '../src/components/NationalRepresentativesBreakdown'
);
const { GroqContextExplainer } = await import('../src/components/GroqContextExplainer');
const { PosterSimulator } = await import('../src/components/PosterSimulator');
const { default: UrbanLocalBodiesPage } = await import('../src/app/urban-local-bodies/page');
const { default: PoliticiansDirectoryPage } = await import('../src/app/politicians/page');
const { default: PoliticianProfilePage } = await import('../src/app/politicians/[slug]/page');
const { default: ComparePoliticiansPage } = await import('../src/app/compare/page');
const { default: ConstituenciesDirectoryPage } = await import('../src/app/constituencies/page');
const { default: PartiesDirectoryPage } = await import('../src/app/parties/page');

let activeRoot: Root | null = null;
let container: HTMLDivElement | null = null;

async function mount(element: React.ReactElement): Promise<HTMLDivElement> {
  container = document.createElement('div');
  document.body.appendChild(container);
  activeRoot = createRoot(container);
  await act(async () => {
    activeRoot!.render(element);
  });
  return container;
}

async function click(el: Element | null) {
  expect(el).not.toBeNull();
  await act(async () => {
    el!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
}

async function setInputValue(input: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = Object.getPrototypeOf(input);
  const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
  await act(async () => {
    const tracker = (input as unknown as { _valueTracker?: { setValue: (v: string) => void } })
      ._valueTracker;
    const prev = input.value;
    if (setter) {
      setter.call(input, value);
    } else {
      input.value = value;
    }
    if (tracker) {
      tracker.setValue(prev);
    }
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });
}

async function submitForm(form: HTMLFormElement | null) {
  expect(form).not.toBeNull();
  const submitBtn = form!.querySelector('button[type="submit"]') as HTMLButtonElement | null;
  await act(async () => {
    if (submitBtn) {
      submitBtn.click();
    } else if (typeof form!.requestSubmit === 'function') {
      form!.requestSubmit();
    } else {
      form!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
  });
}

function findButtonByText(root: Element, text: string | RegExp): HTMLButtonElement | null {
  const buttons = Array.from(root.querySelectorAll('button'));
  return (
    buttons.find(btn => {
      const content = (btn.textContent || '').replace(/\s+/g, ' ').trim();
      return typeof text === 'string' ? content.includes(text) : text.test(content);
    }) || null
  );
}

afterEach(async () => {
  if (activeRoot) {
    await act(async () => {
      activeRoot!.unmount();
    });
    activeRoot = null;
  }
  if (container && container.parentNode) {
    container.parentNode.removeChild(container);
  }
  container = null;
  document.documentElement.className = '';
  document.documentElement.style.fontSize = '';
  pushedRoutes.length = 0;
  mockSearchParams = new URLSearchParams();
  mockPathname = '/';
});

describe('NetaLens Automated UI Button & Interaction Suite', () => {
  beforeAll(() => {
    // Ensure safe matchMedia stub exists
    (happyWindow as unknown as { matchMedia: (q: string) => MediaQueryList }).matchMedia = (
      query: string
    ) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false
      }) as unknown as MediaQueryList;
  });

  test('1. Sandboxed iframe SecurityError resilience: ThemeProvider, Header & AccessibilityWidget buttons all work when localStorage throws', async () => {
    const originalStorage = Object.getOwnPropertyDescriptor(happyWindow, 'localStorage');
    const throwingStorage = {
      getItem: () => {
        throw new DOMException('Blocked a frame with origin from accessing storage', 'SecurityError');
      },
      setItem: () => {
        throw new DOMException('Blocked a frame with origin from accessing storage', 'SecurityError');
      },
      removeItem: () => {
        throw new DOMException('Blocked a frame with origin from accessing storage', 'SecurityError');
      },
      clear: () => {},
      key: () => null,
      length: 0
    };

    Object.defineProperty(happyWindow, 'localStorage', {
      configurable: true,
      get: () => throwingStorage
    });
    g.localStorage = throwingStorage;

    try {
      const rootEl = await mount(
        <ThemeProvider>
          <Header />
          <AccessibilityWidget />
        </ThemeProvider>
      );

      // Font scale button A+
      const fontPlusBtn = findButtonByText(rootEl, 'A+');
      await click(fontPlusBtn);
      expect(document.documentElement.classList.contains('gov-text-lg')).toBe(true);

      // Dark/Light theme toggle
      const darkBtn = rootEl.querySelector('button[aria-label*="Switch to dark theme"]');
      await click(darkBtn);
      expect(document.documentElement.classList.contains('dark')).toBe(true);

      const lightBtn = rootEl.querySelector('button[aria-label*="Switch to light theme"]');
      await click(lightBtn);
      expect(document.documentElement.classList.contains('dark')).toBe(false);

      // Mobile navigation menu toggle
      const mobileMenuBtn = rootEl.querySelector('button[aria-label="Open navigation menu"]');
      await click(mobileMenuBtn);
      expect(rootEl.querySelector('nav[aria-label="Mobile Navigation"]')).not.toBeNull();
      const closeMenuBtn = rootEl.querySelector('button[aria-label="Close navigation menu"]');
      await click(closeMenuBtn);
      expect(rootEl.querySelector('nav[aria-label="Mobile Navigation"]')).toBeNull();

      // Search Registry button opens QuickSearchModal
      const searchBtn = findButtonByText(rootEl, 'Search Registry');
      await click(searchBtn);
      const modalInput = rootEl.querySelector('input[placeholder*="Search"]');
      expect(modalInput).not.toBeNull();
      const closeModalBtn = rootEl.querySelector('button[aria-label="Close search dialog"]');
      await click(closeModalBtn);
      expect(rootEl.querySelector('button[aria-label="Close search dialog"]')).toBeNull();

      // Accessibility widget floating button + controls
      const a11yBtn = rootEl.querySelector('button[aria-label="UX4G Accessibility Settings"]');
      await click(a11yBtn);
      expect(rootEl.textContent).toContain('UX4G Accessibility 3.0');
      const highContrastBtn = rootEl.querySelector('button[aria-label="Toggle High Contrast Mode"]');
      await click(highContrastBtn);
      expect(document.documentElement.classList.contains('high-contrast')).toBe(true);
    } finally {
      if (originalStorage) {
        Object.defineProperty(happyWindow, 'localStorage', originalStorage);
      }
      g.localStorage = happyWindow.localStorage;
    }
  });

  test('2. AnimatedTransitionPanel never freezes in exiting state under rapid re-renders and keeps inner buttons live', async () => {
    let clicks = 0;

    function Harness() {
      const [key, setKey] = React.useState('state-a');
      const [tick, setTick] = React.useState(0);
      return (
        <div>
          <button type="button" onClick={() => setKey('state-b')}>
            Switch State
          </button>
          <button type="button" onClick={() => setTick(t => t + 1)}>
            Force Parent Re-render
          </button>
          <AnimatedTransitionPanel transitionKey={key} variant="ward">
            <div>
              <span data-testid="panel-content">
                {key}:{tick}
              </span>
              <button type="button" onClick={() => (clicks += 1)}>
                Inner Action
              </button>
            </div>
          </AnimatedTransitionPanel>
        </div>
      );
    }

    const rootEl = await mount(<Harness />);
    const panel = () => rootEl.querySelector('[data-transition-phase]') as HTMLElement;
    expect(panel().getAttribute('data-transition-phase')).toBe('entered');

    // Trigger transition AND immediately re-render parent while exiting (reproduces old cancellation bug!)
    await click(findButtonByText(rootEl, 'Switch State'));
    expect(panel().getAttribute('data-transition-phase')).toBe('exiting');
    await click(findButtonByText(rootEl, 'Force Parent Re-render'));

    // Wait past exit (140ms) + enter (260ms)
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 460));
    });

    expect(panel().getAttribute('data-transition-phase')).toBe('entered');
    expect(rootEl.querySelector('[data-testid="panel-content"]')?.textContent).toBe('state-b:1');

    // Inner button must still be live and interactive
    await click(findButtonByText(rootEl, 'Inner Action'));
    expect(clicks).toBe(1);
  });

  test('3. UrbanLocalBodiesPage buttons: tabs, state rail, district drilldown, ward search, pagination, and ULB Wards jump', async () => {
    mockPathname = '/urban-local-bodies';
    const rootEl = await mount(
      <ThemeProvider>
        <UrbanLocalBodiesPage />
      </ThemeProvider>
    );

    // Click State rail button "Maharashtra"
    const mhBtn = findButtonByText(rootEl, /^Maharashtra\b/);
    await click(mhBtn);
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 460));
    });

    // Verify Districts panel settled cleanly and is NOT stuck in exiting
    const panels = Array.from(rootEl.querySelectorAll('[data-transition-phase]'));
    expect(panels.length).toBeGreaterThan(0);
    panels.forEach(p => {
      expect(p.getAttribute('data-transition-phase')).toBe('entered');
    });
    expect(rootEl.textContent).toContain('All Districts in Maharashtra');

    // Submit ward search form via Search button
    const wardSearchInput = rootEl.querySelector(
      'input[placeholder*="Search name, ward, city"]'
    ) as HTMLInputElement;
    expect(wardSearchInput).not.toBeNull();
    await setInputValue(wardSearchInput, 'Pune');
    await submitForm(wardSearchInput.closest('form'));
    expect(rootEl.textContent).toContain('Pune');

    // Reset filter via "Show all nationwide"
    const resetBtn = findButtonByText(rootEl, 'Show all nationwide');
    await click(resetBtn);
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 460));
    });
    expect(rootEl.textContent).toContain('All Verified Nagarsevaks Nationwide');

    // Pagination Next -> Page 2, Previous -> Page 1
    const nextBtn = findButtonByText(rootEl, /^Next$/);
    await click(nextBtn);
    expect(rootEl.textContent).toContain('Page 2 /');
    const prevBtn = findButtonByText(rootEl, /^Previous$/);
    await click(prevBtn);
    expect(rootEl.textContent).toContain('Page 1 /');

    // Switch to Named ULBs tab and click "Wards" button on first row
    const ulbsTab = findButtonByText(rootEl, /All .* Named ULBs/);
    await click(ulbsTab);
    expect(rootEl.textContent).toContain('Named Urban Local Bodies Directory');

    const wardsBtn = findButtonByText(rootEl, /^Wards$/);
    await click(wardsBtn);
    expect(rootEl.textContent).toContain('Verified Nagarsevaks & Councillors');

    // Switch to 36 States & UTs Census tab
    const censusTab = findButtonByText(rootEl, '36 States & UTs Census');
    await click(censusTab);
    expect(rootEl.textContent).toContain('All India Total (36 States & UTs)');
  });

  test('4. PoliticiansDirectoryPage buttons: view toggle, 2026 breakdown toggle, category filter, Search button, Reset, and pagination', async () => {
    mockPathname = '/politicians';
    const originalReplaceState = happyWindow.history.replaceState;
    happyWindow.history.replaceState = () => {
      throw new DOMException('Blocked history.replaceState in sandboxed iframe', 'SecurityError');
    };

    try {
      const rootEl = await mount(
        <ThemeProvider>
          <PoliticiansDirectoryPage />
        </ThemeProvider>
      );

      // Toggle Cards view then back to Table view
      const cardsBtn = rootEl.querySelector('button[aria-label="Card Grid View"]');
      await click(cardsBtn);
      expect(rootEl.textContent).toContain('Inspect Dossier');
      const tableBtn = rootEl.querySelector('button[aria-label="High-Density Table View"]');
      await click(tableBtn);
      expect(rootEl.querySelector('table')).not.toBeNull();

      // Toggle Full 2026 Breakdown
      const breakdownBtn = findButtonByText(rootEl, 'View Full 2026 Breakdown');
      await click(breakdownBtn);
      expect(rootEl.textContent).toContain('Hide 2026 Breakdown');

      // Filter by Lok Sabha MPs button
      const lsBtn = findButtonByText(rootEl, /Lok Sabha MPs/);
      await click(lsBtn);
      expect(rootEl.textContent).toContain('543 matching');

      // Reset filters
      const resetBtn = findButtonByText(rootEl, 'Reset Filters');
      await click(resetBtn);

      // Search "devendra fadnavis" and submit Search button
      const searchInput = rootEl.querySelector(
        'input[aria-label*="Search representatives"]'
      ) as HTMLInputElement;
      expect(searchInput).not.toBeNull();
      await setInputValue(searchInput, 'devendra fadnavis');
      await submitForm(searchInput.closest('form'));
      expect(rootEl.textContent).toContain('Devendra');
      expect(rootEl.textContent).toContain('1 matching');

      // Reset and test Pagination Next -> Page 2
      await click(findButtonByText(rootEl, 'Reset Filters'));
      const nextBtn = findButtonByText(rootEl, /^Next$/);
      await click(nextBtn);
      expect(rootEl.textContent).toContain('Page 2 of');
    } finally {
      happyWindow.history.replaceState = originalReplaceState;
    }
  });

  test('5. NationalRepresentativesBreakdown tabs, tier filters, and View persons jump button', async () => {
    const rootEl = await mount(<NationalRepresentativesBreakdown />);

    // Click Verified Persons tab
    await click(findButtonByText(rootEl, /Verified Persons/));
    expect(rootEl.querySelector('input[placeholder*="Filter by name, ward, ULB, seat"]')).not.toBeNull();

    // Click Breakdown by Category tab
    await click(findButtonByText(rootEl, 'Breakdown by Category'));
    expect(rootEl.textContent).toContain('Combined Indicative Total (All 5 Groupings)');

    // Click Notes & Exclusions tab
    await click(findButtonByText(rootEl, 'Notes & Exclusions'));
    expect(rootEl.textContent).toContain('Not Separately Added (Anti-Double-Counting Rule)');

    // Back to Category-wise Totals -> click View persons button
    await click(findButtonByText(rootEl, 'Category-wise Totals'));
    const viewPersonsBtn = findButtonByText(rootEl, 'View persons');
    await click(viewPersonsBtn);
    expect(rootEl.querySelector('input[placeholder*="Filter by name, ward, ULB, seat"]')).not.toBeNull();
  });

  test('6. PoliticianProfilePage dossier tabs, Save Dossier (blocked storage fallback), and iframe-safe Share button', async () => {
    mockPathname = '/politicians/narendra-modi';
    mockParams = { slug: 'narendra-modi' };

    const originalStorage = Object.getOwnPropertyDescriptor(happyWindow, 'localStorage');
    const throwingStorage = {
      getItem: () => {
        throw new DOMException('Blocked', 'SecurityError');
      },
      setItem: () => {
        throw new DOMException('Blocked', 'SecurityError');
      },
      removeItem: () => {},
      clear: () => {},
      key: () => null,
      length: 0
    };
    Object.defineProperty(happyWindow, 'localStorage', {
      configurable: true,
      get: () => throwingStorage
    });
    g.localStorage = throwingStorage;

    // Make clipboard reject like a cross-origin iframe
    Object.defineProperty(happyWindow.navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: () => Promise.reject(new Error('Clipboard permission denied'))
      }
    });

    try {
      const rootEl = await mount(
        <ThemeProvider>
          <PoliticianProfilePage />
        </ThemeProvider>
      );

      expect(rootEl.textContent).toContain('Narendra Damodardas Modi');

      // Save Dossier toggle must work via in-memory fallback
      const saveBtn = findButtonByText(rootEl, 'Save Dossier');
      await click(saveBtn);
      expect(findButtonByText(rootEl, /^Saved$/)).not.toBeNull();
      await click(findButtonByText(rootEl, /^Saved$/));
      expect(findButtonByText(rootEl, 'Save Dossier')).not.toBeNull();

      // Share button must not crash when clipboard rejects
      const shareBtn = findButtonByText(rootEl, /^Share$/);
      await click(shareBtn);
      expect(rootEl.textContent).toContain('Link Copied');

      // Click every single dossier tab
      await click(findButtonByText(rootEl, 'Finances (Self & Spouse)'));
      expect(rootEl.textContent).toContain('Sworn Financial Ledger');

      await click(findButtonByText(rootEl, 'Judicial Proceedings'));
      expect(rootEl.textContent).toContain('Legal Declarations & Judicial Proceedings');

      await click(findButtonByText(rootEl, 'Legislative Record'));
      expect(rootEl.textContent).toContain('Legislative Participation');

      await click(findButtonByText(rootEl, 'Education (Item 10)'));
      expect(rootEl.textContent).toContain('Educational Background');

      await click(findButtonByText(rootEl, /Verified Activities/));
      expect(rootEl.textContent).toContain('Verified Public Activities');

      await click(findButtonByText(rootEl, 'Career & Jurisdiction'));
      expect(rootEl.textContent).toContain('Public Office Timeline');
    } finally {
      if (originalStorage) {
        Object.defineProperty(happyWindow, 'localStorage', originalStorage);
      }
      g.localStorage = happyWindow.localStorage;
    }
  });

  test('7. ComparePoliticiansPage Swap candidates button swaps Leader A and Leader B', async () => {
    mockPathname = '/compare';
    const rootEl = await mount(
      <ThemeProvider>
        <ComparePoliticiansPage />
      </ThemeProvider>
    );

    const selects = Array.from(rootEl.querySelectorAll('select')) as HTMLSelectElement[];
    expect(selects.length).toBeGreaterThanOrEqual(2);
    const beforeA = selects[0].value;
    const beforeB = selects[1].value;
    expect(beforeA).not.toBe(beforeB);

    const swapBtn = rootEl.querySelector('button[aria-label="Swap candidates"]');
    await click(swapBtn);

    const afterSelects = Array.from(rootEl.querySelectorAll('select')) as HTMLSelectElement[];
    expect(afterSelects[0].value).toBe(beforeB);
    expect(afterSelects[1].value).toBe(beforeA);
  });

  test('8. ConstituenciesDirectoryPage mode toggle, state focus button, and All 36 States/UTs reset button', async () => {
    mockPathname = '/constituencies';
    const rootEl = await mount(
      <ThemeProvider>
        <ConstituenciesDirectoryPage />
      </ThemeProvider>
    );

    // Switch to All Seats mode
    await click(findButtonByText(rootEl, /All Seats/));
    expect(rootEl.textContent).toContain('delimited constituencies across India');
    expect(rootEl.textContent).toContain('Seat Dossier');

    // Switch back to States, Districts & Places
    await click(findButtonByText(rootEl, /States, Districts & Places/));

    // Click "Explore Districts & Places" on first state card
    const exploreBtn = findButtonByText(rootEl, 'Explore Districts & Places');
    await click(exploreBtn);
    const closeFocusBtn = findButtonByText(rootEl, 'All 36 States/UTs');
    expect(closeFocusBtn).not.toBeNull();

    // Close focused state panel
    await click(closeFocusBtn);
    expect(findButtonByText(rootEl, 'All 36 States/UTs')).toBeNull();
  });

  test('9. PartiesDirectoryPage filter tabs switch between All, National, and State & Regional parties', async () => {
    mockPathname = '/parties';
    const rootEl = await mount(
      <ThemeProvider>
        <PartiesDirectoryPage />
      </ThemeProvider>
    );

    const initialCards = rootEl.querySelectorAll('article, a[href^="/parties/"]').length;
    expect(initialCards).toBeGreaterThan(6);

    await click(findButtonByText(rootEl, /National \(/));
    const nationalCards = rootEl.querySelectorAll('a[href^="/parties/"]').length;
    expect(nationalCards).toBeGreaterThan(0);
    expect(nationalCards).toBeLessThan(initialCards);

    await click(findButtonByText(rootEl, /State & Regional \(/));
    const stateCards = rootEl.querySelectorAll('a[href^="/parties/"]').length;
    expect(stateCards).toBeGreaterThan(0);
  });

  test('10. PosterSimulator mode/sample/guardrail/Full Record buttons & GroqContextExplainer modal open/close', async () => {
    let selectedSlug = '';
    const rootEl = await mount(
      <PosterSimulator onSelectPolitician={pol => (selectedSlug = pol.slug)} />
    );

    // Switch to Match by Poster Text mode
    await click(findButtonByText(rootEl, /Match by Poster Text/));
    expect(rootEl.querySelector('textarea')).not.toBeNull();

    // Click a sample poster button
    const sampleBtn = findButtonByText(rootEl, /· [A-Z]{2}$/);
    await click(sampleBtn);

    // Toggle <70% Guardrail button
    const guardrailBtn = findButtonByText(rootEl, 'Test <70% Guardrail');
    await click(guardrailBtn);
    expect(rootEl.textContent).toContain('Guardrail Active (<70%)');

    // Toggle back to high confidence & click Full Record
    await click(findButtonByText(rootEl, 'Guardrail Active (<70%)'));
    const fullRecordBtn = findButtonByText(rootEl, 'Full Record');
    await click(fullRecordBtn);
    expect(selectedSlug.length).toBeGreaterThan(0);

    // Unmount PosterSimulator before testing GroqContextExplainer
    await act(async () => {
      activeRoot!.unmount();
    });
    activeRoot = null;

    const originalFetch = globalThis.fetch;
    globalThis.fetch = (async () =>
      new Response(
        JSON.stringify({
          success: true,
          headline: 'Official Dossier Context — Narendra Modi',
          explanation: 'Verified ECI Form 26 summary.',
          grounded_citations: ['ECI Form 26 (2024)'],
          neutrality_disclaimer: 'Zero-Winner Standard.',
          model_used: 'NetaLens Statutory Reference Engine'
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )) as unknown as typeof fetch;

    try {
      const explainerRoot = await mount(
        <GroqContextExplainer
          contextType="profile"
          targetSlug="narendra-modi"
          buttonLabel="Explain Dossier"
        />
      );
      await click(findButtonByText(explainerRoot, 'Explain Dossier'));
      expect(explainerRoot.textContent).toContain('Official Dossier Context');

      await click(findButtonByText(explainerRoot, /^Done$/));
      expect(explainerRoot.textContent).not.toContain('Official Dossier Context');
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
