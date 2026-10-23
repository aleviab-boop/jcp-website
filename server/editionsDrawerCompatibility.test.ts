import { describe, expect, it } from "vitest";
import vm from "node:vm";
import { editionsDrawerCompatibility } from "./services/editionsDrawerCompatibility";

type Listener = (event: { target: FakeElement }) => void;

class FakeClassList {
  private readonly values: Set<string>;
  mutations = 0;

  constructor(private readonly owner: FakeElement, initial: string[] = []) {
    this.values = new Set(initial);
  }

  contains(token: string) {
    return this.values.has(token);
  }

  add(...tokens: string[]) {
    if (tokens.some((token) => !this.values.has(token))) {
      tokens.forEach((token) => this.values.add(token));
      this.mutations++;
      this.owner.notify("class");
    }
  }

  remove(...tokens: string[]) {
    if (tokens.some((token) => this.values.has(token))) {
      tokens.forEach((token) => this.values.delete(token));
      this.mutations++;
      this.owner.notify("class");
    }
  }

  toggle(token: string, force?: boolean) {
    const shouldHave = force === undefined ? !this.values.has(token) : force;
    if (shouldHave) this.add(token);
    else this.remove(token);
    return shouldHave;
  }
}

class FakeElement {
  readonly dataset: Record<string, string> = {};
  readonly attributes = new Map<string, string>();
  readonly observers: Array<{ callback: () => void; filter?: string[] }> = [];
  readonly classList: FakeClassList;
  parent: FakeElement | null = null;
  panels: FakeElement[] = [];

  constructor(classes: string[] = [], attributes: Record<string, string> = {}) {
    this.classList = new FakeClassList(this, classes);
    Object.entries(attributes).forEach(([name, value]) => this.attributes.set(name, value));
  }

  getAttribute(name: string) {
    return this.attributes.get(name) ?? null;
  }

  setAttribute(name: string, value: string) {
    this.attributes.set(name, value);
    this.notify(name);
  }

  querySelectorAll(selector: string) {
    return selector === ".modal-wrapper" ? this.panels : [];
  }

  closest(selector: string) {
    for (let element: FakeElement | null = this; element; element = element.parent) {
      if (selector === "[data-section], .mobile-point" &&
          (element.attributes.has("data-section") || element.classList.contains("mobile-point"))) return element;
      if (selector === ".close-btn-link, #backBtn" &&
          (element.classList.contains("close-btn-link") || element.getAttribute("id") === "backBtn")) return element;
    }
    return null;
  }

  notify(attribute: string) {
    this.observers
      .filter((observer) => !observer.filter || observer.filter.includes(attribute))
      .forEach((observer) => observer.callback());
  }
}

class FakeMutationObserver {
  constructor(private readonly callback: () => void) {}

  observe(target: FakeElement, options: { attributeFilter?: string[] }) {
    target.observers.push({ callback: this.callback, filter: options.attributeFilter });
  }
}

class FakeDocument {
  readyState = "complete";
  highlighted: FakeElement | null = null;
  private readonly listeners = new Map<string, Listener[]>();

  constructor(readonly wrap: FakeElement) {}

  querySelector(selector: string) {
    if (selector === ".model-drawer-wrap") return this.wrap;
    if (selector === ".hud-nav [data-section].highlighted") return this.highlighted;
    return null;
  }

  addEventListener(type: string, listener: Listener) {
    const listeners = this.listeners.get(type) ?? [];
    listeners.push(listener);
    this.listeners.set(type, listeners);
  }

  click(target: FakeElement) {
    this.listeners.get("click")?.forEach((listener) => listener({ target }));
  }

  listenerCount(type: string) {
    return this.listeners.get(type)?.length ?? 0;
  }
}

function createHarness(options: {
  wrapClasses?: string[];
  ariaHidden?: boolean;
  panels?: Array<{ model: string; active?: boolean }>;
  highlightedModel?: string;
} = {}) {
  const wrap = new FakeElement(options.wrapClasses ?? ["is-visible"]);
  if (options.ariaHidden) wrap.setAttribute("aria-hidden", "true");
  wrap.panels = (options.panels ?? [
    { model: "storefront", active: true },
    { model: "payments" },
  ]).map(({ model, active }) => new FakeElement(active ? ["modal-wrapper", "is-active"] : ["modal-wrapper"], { "data-model": model }));

  const document = new FakeDocument(wrap);
  if (options.highlightedModel) {
    document.highlighted = new FakeElement(["highlighted"], { "data-section": options.highlightedModel });
  }

  const frames: Array<() => void> = [];
  const run = () => vm.runInNewContext(editionsDrawerCompatibility, {
    document,
    MutationObserver: FakeMutationObserver,
    requestAnimationFrame: (callback: () => void) => frames.push(callback),
  });
  const flush = () => {
    while (frames.length) frames.shift()!();
  };
  const mutations = () => [wrap, ...wrap.panels].reduce((count, element) => count + element.classList.mutations, 0);

  return { document, flush, mutations, run, wrap };
}

describe("editions drawer compatibility", () => {
  it("installs the restoration guard only once", () => {
    const drawer = createHarness();

    drawer.run();
    drawer.run();

    expect(drawer.wrap.dataset.restorationGuard).toBe("true");
    expect(drawer.wrap.observers).toHaveLength(1);
    expect(drawer.document.listenerCount("click")).toBe(1);
  });

  it("uses the model requested by the clicked navigation control", () => {
    const drawer = createHarness({
      panels: [{ model: "storefront", active: true }, { model: "payments" }],
    });
    drawer.run();

    const nav = new FakeElement([], { "data-section": "storefront", "data-model-target": "payments" });
    drawer.document.click(nav);
    drawer.flush();

    expect(drawer.wrap.panels[0].classList.contains("is-active")).toBe(false);
    expect(drawer.wrap.panels[1].classList.contains("is-active")).toBe(true);
  });

  it("restores is-open and the matching active pane after the original timer race", () => {
    const drawer = createHarness({
      wrapClasses: ["is-visible", "is-closing"],
      highlightedModel: "payments",
      panels: [{ model: "storefront", active: true }, { model: "payments" }],
    });
    drawer.run();
    drawer.flush();

    expect(drawer.wrap.classList.contains("is-open")).toBe(true);
    expect(drawer.wrap.classList.contains("is-closing")).toBe(false);
    expect(drawer.wrap.panels[0].classList.contains("is-active")).toBe(false);
    expect(drawer.wrap.panels[1].classList.contains("is-active")).toBe(true);
  });

  it("never reopens a drawer explicitly closed with aria-hidden=true", () => {
    const drawer = createHarness({
      wrapClasses: ["is-visible"],
      ariaHidden: true,
      highlightedModel: "payments",
    });
    drawer.run();
    drawer.flush();

    expect(drawer.wrap.classList.contains("is-open")).toBe(false);
    expect(drawer.mutations()).toBe(0);
  });

  it("does not mutate an already synchronized drawer", () => {
    const drawer = createHarness({
      wrapClasses: ["is-visible", "is-open"],
      highlightedModel: "storefront",
      panels: [{ model: "storefront", active: true }, { model: "payments" }],
    });
    drawer.run();
    drawer.flush();
    drawer.flush();

    expect(drawer.mutations()).toBe(0);
  });
});
