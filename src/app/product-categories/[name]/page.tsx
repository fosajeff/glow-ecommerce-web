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
  title: "Jenny's glow | Category",
  description:
    "Browse our wide selection of products. Find the perfect items for your needs at competitive prices.",
  keywords: [
    "shop",
    "products",
    "store",
    "ecommerce",
    "buy online",
    "bath",
    "body",
  ],
  openGraph: {
    title: "Jenny's glow | Category",
    description: "Browse our wide selection of products",
    url: "https://yourstore.com/shop",
    type: "website",
    images: [
      {
        url: "https://yourstore.com/images/shop-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Your Store Shop",
      },
    ],
  },
};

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
    </>
  );
};

export default ProductCategory;
