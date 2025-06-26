import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ShopSection from "@/sections/shop/shop";
import { Metadata } from "next";
import {
  getProductCategoriesFn,
  getOnlineStockFn,
} from "@/features/product/productApi";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const categoryName = decodeURIComponent(name);

  return {
    title: `${categoryName} | Premium Skincare & Body Care | Jenny's Glow`,
    description: `Explore our ${categoryName} collection. High-quality products with natural ingredients. Free shipping on orders over ₦10,000.`,
    keywords: [
      categoryName.toLowerCase(),
      `${categoryName} products`,
      `buy ${categoryName} online`,
      "skincare",
      "body care",
      "natural beauty products",
      "Nigerian skincare",
    ],
    openGraph: {
      title: `${categoryName} Collection | Jenny's Glow`,
      description: `Browse our premium ${categoryName} products`,
      url: `https://jennysglow.com/product-categories/${categoryName}`,
      type: "website",
      images: [
        {
          url: `/images/categories/${categoryName
            .toLowerCase()
            .replace(/\s+/g, "-")}-og.jpg`,
          width: 1200,
          height: 630,
          alt: `${categoryName} products from Jenny's Glow`,
        },
      ],
      siteName: "Jenny's Glow",
    },
    twitter: {
      card: "summary_large_image",
      title: `${categoryName} Collection | Jenny's Glow`,
      description: `Browse our premium ${categoryName} products`,
      images: [
        `/images/categories/${categoryName
          .toLowerCase()
          .replace(/\s+/g, "-")}-og.jpg`,
      ],
    },
    alternates: {
      canonical: `https://jennysglow.com/product-categories/${categoryName}`,
    },
  };
}

interface ProductCategoryProps {
  params: Promise<{ name: string }>;
  searchParams: Promise<{
    page?: string;
    category?: string;
    start_price?: string;
    end_price?: string;
    sort?: string;
    sortBy?: string;
    sortDirection?: string;
  }>;
}

const ProductCategory = async ({
  params,
  searchParams,
}: ProductCategoryProps) => {
  const { name } = await params;
  const searchParam = await searchParams;

  const cleanSlug = decodeURIComponent(name);

  // Parse search params with defaults
  const page = parseInt(searchParam?.page || "1");
  const limit = 12;
  const category = searchParam?.category || "";
  const start_price = searchParam?.start_price || "0";
  const end_price = searchParam?.end_price || "60000";
  const sort = searchParam?.sort || "default";
  const sortBy = searchParam?.sortBy || "";
  const sortDirection = searchParam?.sortDirection || "";

  // Fetch data in parallel
  const [categoriesResponse, productsResponse] = await Promise.all([
    getProductCategoriesFn(),
    getOnlineStockFn({
      page,
      limit,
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
    "@type": "CollectionPage",
    name: `${cleanSlug} Products`,
    description: `Collection of ${cleanSlug} products from Jenny's Glow`,
    url: typeof window !== "undefined" ? window.location.href : "",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.name,
          url: `https://jennysglow.com/shop/${product.name || product.id}`,
          image: product.images?.[0] || "/placeholder-product.jpg",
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
    },
  };

  return (
    <>
      <Header />
      <PageHeader
        title={cleanSlug}
        pages={category ? ["Shop", `${cleanSlug}`, `${category || ""}`] : []}
      />
      <ShopSection
        categories={categories}
        initialProducts={products}
        initialPagination={pagination}
        initialFilters={{
          page,
          limit,
          category,
          start_price,
          end_price,
          sort,
          sortBy,
          sortDirection,
        }}
        isProdutCateory
        slug={name}
      />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
};

export default ProductCategory;
