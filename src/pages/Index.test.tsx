import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import Index from "@/pages/Index";
import { getAllServices, getCategories, getCategoryPath, getServicePath } from "@/lib/aws-data";

describe("homepage", () => {
  it("links every category and service, and describes the page consistently", async () => {
    render(
      <HelmetProvider>
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Index />
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByRole("main")).toBeInTheDocument();
    // Plain DOM lookups: 81 getByRole name queries take seconds in jsdom.
    const links = new Map(Array.from(document.querySelectorAll("main a"), (a) => [a.textContent, a.getAttribute("href")]));
    for (const category of getCategories()) {
      expect(links.get(category.name)).toBe(getCategoryPath(category.slug));
    }
    for (const service of getAllServices()) {
      expect(links.get(service.service_name)).toBe(getServicePath(service));
    }

    const description = screen.getByText(/^69 AWS services, each explained/).textContent;
    await waitFor(() => {
      for (const selector of ['meta[name="description"]', 'meta[property="og:description"]']) {
        expect(document.head.querySelector(selector)).toHaveAttribute("content", description);
      }
    });
  });
});
