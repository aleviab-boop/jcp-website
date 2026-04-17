import { describe, it, expect } from "vitest";
import * as fs from "fs";
import * as path from "path";

const CLIENT_SRC = path.resolve(__dirname, "../client/src");

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(CLIENT_SRC, relPath), "utf-8");
}

describe("Editions Internal Routing", () => {
  describe("No external Webflow links remain (except Editions2026 iframe)", () => {
    const filesToCheck = [
      "components/JcpNavigation.tsx",
      "components/JcpFooter.tsx",
      "components/SiteFooter.tsx",
      "components/SiteHeader.tsx",
      "pages/Editions.tsx",
      "pages/Editions2024.tsx",
      "pages/Editions2025.tsx",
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

    it("Editions2024 links to /editions/2025 internally", () => {
      const content = readFile("pages/Editions2024.tsx");
      expect(content).toContain('href="/editions/2025"');
      expect(content).not.toContain("target=\"_blank\"");
    });

    it("Editions2025 links to /editions/2024 internally", () => {
      const content = readFile("pages/Editions2025.tsx");
      expect(content).toContain('href="/editions/2024"');
    });
  });

  describe("Editions2026 page exists", () => {
    it("Editions2026.tsx file exists", () => {
      const filePath = path.join(CLIENT_SRC, "pages/Editions2026.tsx");
      expect(fs.existsSync(filePath)).toBe(true);
    });

    it("Editions2026 embeds the Webflow playground via iframe", () => {
      const content = readFile("pages/Editions2026.tsx");
      expect(content).toContain("iframe");
      expect(content).toContain("jiocommerce-v2.webflow.io/editions/edition-2026");
    });
  });

  describe("Route registered in App.tsx", () => {
    it("App.tsx has /editions/2026 route", () => {
      const content = readFile("App.tsx");
      expect(content).toContain("/editions/2026");
      expect(content).toContain("Editions2026");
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
