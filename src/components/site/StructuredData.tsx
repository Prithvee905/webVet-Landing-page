import { site, pricing } from "@/config/site";
import { faq } from "./Faq";

/** JSON-LD for search engines. Only facts that are also stated on the page. */
export default function StructuredData() {
  const org = `${site.url}/#organization`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: site.name,
        url: site.url,
        logo: `${site.url}/vetos-mark.png`,
        email: site.supportEmail,
        areaServed: "IN",
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
        publisher: { "@id": org },
      },
      {
        "@type": "SoftwareApplication",
        name: site.name,
        url: site.url,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Veterinary practice management software",
        operatingSystem: "Web browser",
        description:
          "Veterinary clinic and hospital management software for India: pet and owner records, consultations, SOAP notes, prescriptions, GST-ready invoices, pharmacy and stock, appointments, lab, and WhatsApp invoices, reminders and campaigns.",
        publisher: { "@id": org },
        offers: [
          {
            "@type": "Offer",
            name: "Basic plan",
            price: String(pricing.clinic.from),
            priceCurrency: "INR",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: String(pricing.clinic.from),
              priceCurrency: "INR",
              unitCode: "ANN",
            },
            url: `${site.url}/#pricing`,
          },
          {
            "@type": "Offer",
            name: "Enterprise",
            description: "Custom quotation for veterinary hospitals, with customization.",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: String(pricing.enterprise.from),
              priceCurrency: "INR",
            },
            url: `${site.url}/#pricing`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
