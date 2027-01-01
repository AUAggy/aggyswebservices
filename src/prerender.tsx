import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import AppRoutes from "@/AppRoutes";

const extractHelmetElements = (helmet: HelmetServerState | undefined) => {
  if (!helmet) return [] as string[];

  const elements = [
    helmet.base.toString(),
    helmet.link.toString(),
    helmet.meta.toString(),
    helmet.script.toString(),
  ];

  return elements.filter((value) => value && value.trim().length > 0);
};

const extractTitle = (helmet: HelmetServerState | undefined) => {
  if (!helmet) return undefined;
  const titleTag = helmet.title.toString();
  if (!titleTag) return undefined;
  return titleTag.replace(/^<title[^>]*>/i, "").replace(/<\/title>$/i, "");
};

export async function prerender(data: { url: string }) {
  // Imported here so the server renderer stays out of the browser bundle.
  const { renderToString } = await import("react-dom/server");
  const { StaticRouter } = await import("react-router-dom/server");
  const helmetContext: { helmet?: HelmetServerState } = {};

  const app = (
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={data.url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  const html = renderToString(app);
  const helmet = helmetContext.helmet;
  const elements = extractHelmetElements(helmet);
  const title = extractTitle(helmet);

  return {
    html,
    head: {
      title,
      elements: new Set(elements),
    },
  };
}
