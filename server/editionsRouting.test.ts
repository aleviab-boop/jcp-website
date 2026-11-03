import { describe, it, expect } from "vitest";
import * as fs from "fs";
import * as path from "path";

const CLIENT_SRC = path.resolve(__dirname, "../client/src");

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(CLIENT_SRC, relPath), "utf-8");
}

describe("Editions Internal Routing", () => {
  describe("No external Webflow links remain in navigation/footer components", () => {
    const filesToCheck = [
      "components/JcpNavigation.tsx",
      "components/JcpFooter.tsx",
      "components/SiteFooter.tsx",
      "components/SiteHeader.tsx",
      "pages/Editions.tsx",
    ];

    filesToCheck.forEach((file) => {
      it(`${file} has no Webflow links`, () => {
        const content = readFile(file);
        expect(content).not.toContain("jiocommerce-v2.webflow.io");
      });
    });
  });

  describe("Internal routes are used", () => {
    it("JcpNavigation uses internal /editions/ routes", () => {
      const content = readFile("components/JcpNavigation.tsx");
      expect(content).toContain("/editions/2026");
      expect(content).toContain("/editions/2025");
      expect(content).toContain("/editions/2024");
    });

    it("Editions index page uses internal /editions/ routes", () => {
      const content = readFile("pages/Editions.tsx");
      expect(content).toContain('href: "/editions/2025"');
      expect(content).toContain('href: "/editions/2024"');
      expect(content).toContain('href: "/editions/2026"');
    });
  });

  describe("Edition pages use correct rendering approach", () => {
    it("pages/Editions2024.tsx uses EditionsFullPage (document.write, no iframe)", () => {
      const content = readFile("pages/Editions2024.tsx");
      expect(content).toContain("EditionsFullPage");
      expect(content).toContain('year="2024"');
    });

    it("pages/Editions2025.tsx uses EditionsFullPage (document.write, no iframe)", () => {
      const content = readFile("pages/Editions2025.tsx");
      expect(content).toContain("EditionsFullPage");
      expect(content).toContain('year="2025"');
    });

    it("pages/Editions2026.tsx uses EditionsProxy (iframe for 3D interactive)", () => {
      const content = readFile("pages/Editions2026.tsx");
      expect(content).toContain("EditionsProxy");
      expect(content).toContain('year="2026"');
    });
  });

  describe("EditionsProxy component exists as iframe fallback", () => {
    it("EditionsProxy renders an iframe with src to proxy endpoint (fallback for SPA)", () => {
      const content = readFile("components/EditionsProxy.tsx");
      expect(content).toContain("iframe");
      expect(content).toContain("/api/editions-proxy/");
      // Should NOT use srcdoc approach
      expect(content).not.toContain("srcDoc");
      expect(content).not.toContain("sandbox=");
    });
  });

  describe("Server serves editions directly (no iframe overhead)", () => {
    it("editionsProxyRouter.ts has direct /editions/:year routes", () => {
      const serverSrc = path.resolve(__dirname, ".");
      const content = fs.readFileSync(
        path.join(serverSrc, "routers/editionsProxyRouter.ts"),
        "utf-8"
      );
      // Direct routes serve Webflow HTML without iframe
      expect(content).toContain('/editions/:year');
    });

    it("Internal links use /editions/ paths not /api/editions-proxy/", () => {
      const serverSrc = path.resolve(__dirname, ".");
      const content = fs.readFileSync(
        path.join(serverSrc, "routers/editionsProxyRouter.ts"),
        "utf-8"
      );
      // Link rewriting should produce /editions/YEAR paths
      expect(content).toContain('`href="${origin}/editions/');
    });
  });

  describe("Server proxy router maps Webflow URLs", () => {
    it("editionsProxyRouter.ts maps all three years to Webflow paths", () => {
      const serverSrc = path.resolve(__dirname, ".");
      const content = fs.readFileSync(
        path.join(serverSrc, "routers/editionsProxyRouter.ts"),
        "utf-8"
      );
      expect(content).toContain("jiocommerce-v2.webflow.io");
      expect(content).toContain('"/editions/2024"');
      expect(content).toContain('"/editions/2025"');
      expect(content).toContain('"/editions/edition-2026"');
    });
  });

  describe("Route registered in App.tsx", () => {
    it("App.tsx routes the native /editions/2027 page through preview access", () => {
      const content = readFile("App.tsx");
      expect(content).toContain('lazy(() => import("./pages/Editions2027Access"))');
      expect(content).toContain('<Route path="/editions/2027" component={Editions2027Access} />');
    });

    it("App.tsx retains the /editions/2026 React fallback route", () => {
      const content = readFile("App.tsx");
      expect(content).toContain("/editions/2026");
      expect(content).toContain("Editions2026");
    });

    it("App.tsx has /editions/2025 and /editions/2024 React routes (EditionsFullPage approach)", () => {
      const content = readFile("App.tsx");
      // 2024/2025 use EditionsFullPage which fetches from API proxy and replaces document
      expect(content).toMatch(/Route.*path="\/editions\/2025"/);
      expect(content).toMatch(/Route.*path="\/editions\/2024"/);
    });
  });

  describe("Editions index has 2026 entry", () => {
    it("Editions.tsx includes 2026 edition card", () => {
      const content = readFile("pages/Editions.tsx");
      expect(content).toContain('year: "2026"');
      expect(content).toContain("AI-Native Commerce");
    });
  });

  describe("SiteFooter uses internal routes", () => {
    it("SiteFooter has internal /editions/ links", () => {
      const content = readFile("components/SiteFooter.tsx");
      expect(content).toContain("/editions/2025");
      expect(content).toContain("/editions/2024");
    });
  });
});
