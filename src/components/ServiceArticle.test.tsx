import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ServiceArticle } from "@/components/ServiceArticle";
import { getAllServices, getServiceByName, getServicePath } from "@/lib/aws-data";

const words = (text: string) => text.replace(/\s+/g, "");

describe.each(getAllServices())("ServiceArticle for $service_name", (service) => {
  it("renders every word of the entry, with its docs link and alternative", () => {
    const { container } = render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ServiceArticle service={service} />
      </MemoryRouter>
    );
    const text = (id: string) => words(container.querySelector(`section[aria-labelledby="${id}"]`)!.textContent!);

    expect(text("plain-english")).toContain(words(service.feynman_definition));
    const [intro] = service.architectural_deep_dive.split("Gotcha #1:");
    expect(text("how-it-works")).toContain(words(intro));
    expect(text("gotchas")).toBe("Gotchas" + words(service.architectural_deep_dive.slice(intro.length)));
    for (const capability of service.key_capabilities ?? []) {
      expect(text("how-it-works")).toContain(words(capability));
    }
    expect(text("example")).toContain(words(service.scenario_example));

    expect(container.querySelector(`a[href="${service.aws_user_guide_documentation}"]`)).toBeInTheDocument();
    const alternative = getServiceByName(service.choose_instead.service)!;
    expect(container.querySelector(`a[href="${getServicePath(alternative)}"]`)).toBeInTheDocument();
    for (const link of container.querySelectorAll('nav a[href^="#"]')) {
      expect(container.querySelector(link.getAttribute("href")!)).toBeInTheDocument();
    }
  });
});

it("labels the scenario as illustrative", () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ServiceArticle service={getAllServices()[0]} />
    </MemoryRouter>
  );
  expect(screen.getByText(/^Illustrative scenario/)).toBeVisible();
});
