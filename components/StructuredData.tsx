import Script from 'next/script';

export default function StructuredData() {
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Workday Energy Hacks",
    "description": "A comprehensive ebook with proven strategies to maintain high energy levels throughout your workday. Includes actionable tips, scientific insights, and practical techniques.",
    "brand": {
      "@type": "Brand",
      "name": "PowerBreaks"
    },
    "offers": {
      "@type": "Offer",
      "price": "19.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "url": "https://powerbreaks.com/workday-energy-hacks"
    },
    "image": "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=800",
    "url": "https://powerbreaks.com/workday-energy-hacks"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is included in the Workday Energy Hacks ebook?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The ebook includes 50+ proven energy-boosting techniques, scientific research on productivity, practical workplace strategies, morning routines, nutrition tips, and movement exercises designed for busy professionals."
        }
      },
      {
        "@type": "Question",
        "name": "How quickly will I see results?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Many readers report feeling more energized within the first week of implementing our techniques. The strategies are designed for immediate application with progressive improvements over time."
        }
      },
      {
        "@type": "Question",
        "name": "Is this suitable for remote workers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely! The ebook includes specific strategies for remote workers, home office optimization, and techniques for maintaining energy when working from home."
        }
      },
      {
        "@type": "Question",
        "name": "What format is the ebook available in?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The ebook is available in PDF format, optimized for reading on all devices including smartphones, tablets, and computers. It's also printer-friendly for those who prefer physical copies."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer a money-back guarantee?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer a 30-day money-back guarantee. If you're not completely satisfied with the content, we'll provide a full refund, no questions asked."
        }
      }
    ]
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PowerBreaks",
    "url": "https://powerbreaks.com/workday-energy-hacks",
    "logo": "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
  };

  return (
    <>
      <Script
        id="product-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
    </>
  );
}