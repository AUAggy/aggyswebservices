import awsData from "@/data/aws-services.json";

export const baseUrl = "https://aggyswebservices.com";
export const brandName = "AWS in Plain English";
export const brandDescription = "Plain-English explanations of AWS services with practical examples and technical deep dives.";
export const ogImage = `${baseUrl}/og-image.png`;
export const ogImageAlt = "AWS in Plain English cover image";
export const licenseUrl = `${baseUrl}/license/`;

// Content dates come from the dataset, not the build, so a redeploy never fakes freshness.
export const contentDate = awsData.metadata.last_updated;

export const getOrganizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: brandName,
  url: baseUrl,
  logo: `${baseUrl}/apple-touch-icon.png`,
});

export const getWebSiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: brandName,
  url: baseUrl,
  description: brandDescription,
  publisher: {
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
  },
});

export const getCollectionPageJsonLd = ({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name,
  description,
  url,
  isPartOf: {
    "@type": "WebSite",
    name: brandName,
    url: baseUrl,
  },
  dateModified: contentDate,
  license: licenseUrl,
  copyrightHolder: {
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
  },
});

export const getCategoryJsonLd = ({
  name,
  description,
  url,
  itemUrls,
}: {
  name: string;
  description: string;
  url: string;
  itemUrls: string[];
}) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name,
  description,
  url,
  isPartOf: {
    "@type": "WebSite",
    name: brandName,
    url: baseUrl,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: itemUrls.map((itemUrl, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: itemUrl,
    })),
  },
  dateModified: contentDate,
  license: licenseUrl,
  copyrightHolder: {
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
  },
});

export const getServiceArticleJsonLd = ({
  serviceName,
  description,
  url,
}: {
  serviceName: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: serviceName,
  description,
  url,
  author: {
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
  },
  publisher: {
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/apple-touch-icon.png`,
    },
  },
  about: {
    "@type": "Service",
    name: serviceName,
    provider: {
      "@type": "Organization",
      name: "Amazon Web Services",
      url: "https://aws.amazon.com/",
    },
  },
  isPartOf: {
    "@type": "WebSite",
    name: brandName,
    url: baseUrl,
  },
  dateModified: contentDate,
  license: licenseUrl,
  copyrightHolder: {
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
  },
});

export const getLegalPageJsonLd = ({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  name,
  description,
  url,
  isPartOf: {
    "@type": "WebSite",
    name: brandName,
    url: baseUrl,
  },
  dateModified: contentDate,
  license: licenseUrl,
  copyrightHolder: {
    "@type": "Organization",
    name: brandName,
    url: baseUrl,
  },
});
