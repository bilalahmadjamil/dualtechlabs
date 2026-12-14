import { getSiteUrl } from "@/config/site";
import { contactEmail, whatsappPhoneDigits } from "@/config/contact";
import { servicesData } from "@/data/services";

const DESCRIPTION =
  "DualTech Labs builds proprietary software products and partners with ambitious businesses to architect, design, and engineer theirs.";

export function SeoJsonLd() {
  const base = getSiteUrl();

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: "DualTech Labs",
        url: base,
        logo: {
          "@type": "ImageObject",
          url: `${base}/icon.svg`,
        },
        description: DESCRIPTION,
        email: contactEmail,
        telephone: `+${whatsappPhoneDigits}`,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: contactEmail,
            telephone: `+${whatsappPhoneDigits}`,
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${base}/#service`,
        name: "DualTech Labs — Technology Products & Product Engineering",
        url: base,
        image: `${base}/images/hero-editorial.jpg`,
        description: DESCRIPTION,
        email: contactEmail,
        telephone: `+${whatsappPhoneDigits}`,
        provider: { "@id": `${base}/#organization` },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Engineering & Design Capabilities",
          itemListElement: servicesData.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              url: `${base}/services/${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: "DualTech Labs",
        description: DESCRIPTION,
        inLanguage: "en-US",
        publisher: { "@id": `${base}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
