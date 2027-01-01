import { Link } from "react-router-dom";
import { SearchBar } from "@/components/SearchBar";
import { ServiceIcon } from "@/components/ServiceIcon";
import { getCategories, getCategoryPath, getMetadata, getServicePath, getServicesByCategory } from "@/lib/aws-data";
import Seo from "@/components/Seo";
import SiteFooter from "@/components/SiteFooter";
import {
  baseUrl,
  brandDescription,
  brandName,
  getCollectionPageJsonLd,
  getOrganizationJsonLd,
  getWebSiteJsonLd,
} from "@/lib/seo";

const Index = () => {
  const categories = getCategories();
  const metadata = getMetadata();
  const description = `${metadata.total_services} AWS services, each explained with an everyday analogy, the gotchas that bite in practice, and a worked example.`;
  const jsonLd = [
    getOrganizationJsonLd(),
    getWebSiteJsonLd(),
    getCollectionPageJsonLd({
      name: brandName,
      description: brandDescription,
      url: `${baseUrl}/`,
    }),
  ];

  return (
    <div className="min-h-screen">
      <Seo
        title="AWS in Plain English: 69 services explained simply"
        description={description}
        canonicalPath="/"
        jsonLd={jsonLd}
      />
      <main className="container-wide pt-10 sm:pt-16 pb-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            AWS in <span className="text-accent-text">Plain English</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            {description}
          </p>
          <SearchBar size="large" placeholder="Try S3, queue, or database" />
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <section key={category.slug} aria-labelledby={category.slug}>
              <h2 id={category.slug} className="border-t-2 border-foreground pt-3 mb-3 text-lg">
                <Link to={getCategoryPath(category.slug)} className="hover:underline underline-offset-4">
                  {category.name}
                </Link>
              </h2>
              <ul>
                {getServicesByCategory(category.slug).map((service) => (
                  <li key={service.service_name}>
                    <Link
                      to={getServicePath(service)}
                      className="flex items-center gap-2.5 py-1.5 hover:underline underline-offset-4"
                    >
                      <ServiceIcon icon={service.icon} className="h-5 w-5" />
                      {service.service_name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
};

export default Index;
