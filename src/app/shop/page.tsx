import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ShopSection from "@/sections/shop/shop";
import { Metadata } from "next";
import {
  getProductCategoriesFn,
  getOnlineStockFn,
} from "@/features/product/productApi";

export const metadata: Metadata = {
  title: "Premium Skincare & Body Care Products | Jenny's Glow",
  description:
    "Shop our curated collection of high-quality skincare and body care products. Wholesale prices, natural ingredients, free shipping on orders over ₦10,000.",
  keywords: [
    "skincare products",
    "body care",
    "natural beauty products",
    "wholesale cosmetics",
    "Nigerian skincare",
    "luxury bath products",
    "organic skincare",
    "beauty products online",
  ],
  openGraph: {
    title: "Shop Premium Beauty Products | Jenny's Glow",
    description: "Discover our collection of skincare and body care essentials",
    url: "https://jennysglow.com/shop",
    type: "website",
    images: [
      {
        url: "/product2.webp",
        width: 1200,
        height: 630,
        alt: "Jenny's Glow Product Collection",
      },
    ],
    siteName: "Jenny's Glow",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop Premium Beauty Products | Jenny's Glow",
    description: "Discover our collection of skincare and body care essentials",
    images: ["/product2.webp"],
  },
  alternates: {
    canonical: "https://jennysglow.com/shop",
  },
};

interface ShopPageProps {
  searchParams: Promise<{
    page?: string;
    category?: string;
    name?: string;
    start_price?: string;
    end_price?: string;
    sort?: string;
    sortBy?: string;
    sortDirection?: string;
  }>;
}

const ShopPage = async ({ searchParams }: ShopPageProps) => {
  const params = await searchParams;
  // Parse search params with defaults
  const page = parseInt(params?.page || "1");
  const limit = 12;
  const category = params?.category || "";
  const name = params?.name || "";

  const start_price = params?.start_price || "0";
  const end_price = params?.end_price || "60000";
  const sort = params?.sort || "default";
  const sortBy = params?.sortBy || "";
  const sortDirection = params?.sortDirection || "";

  // Fetch data in parallel
  const [categoriesResponse, productsResponse] = await Promise.all([
    getProductCategoriesFn(),
    getOnlineStockFn({
      page,
      limit,
      name,
      category,
      start_price,
      end_price,
      sort,
      sortBy,
      sortDirection,
    }),
  ]);

  const categories = categoriesResponse?.data?.data || [];
  const products = productsResponse?.data?.data || [];
  const pagination = productsResponse?.data?.pagination || {
    total: 0,
    page: 1,
    limit,
    hasNext: true,
    hasPrev: false,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        url: `https://jennysglow.com/products/${product.name}`,
        image: product.images?.[0] || "/fallback.jpg",
        description: product.description,
        offers: {
          "@type": "Offer",
          priceCurrency: "NGN",
          price: product.price,
          availability:
            product.quantity > 0
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
        },
      },
    })),
  };

  return (
    <>
      <Header />
      <PageHeader title="Shop" />
      <ShopSection
        categories={categories}
        initialProducts={products}
        initialPagination={pagination}
        initialFilters={{
          page,
          limit,
          name,
          category,
          start_price,
          end_price,
          sort,
          sortBy,
          sortDirection,
        }}
      />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
};

export default ShopPage;
