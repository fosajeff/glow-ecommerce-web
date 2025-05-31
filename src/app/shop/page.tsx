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
  title: "Jenny's glow | Shop",
  description:
    "Browse our wide selection of products. Find the perfect items for your needs at competitive prices.",
  keywords: ["shop", "products", "store", "ecommerce", "buy online"],
  openGraph: {
    title: "Jenny's glow | Shop",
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

  console.log(products);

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
    </>
  );
};

export default ShopPage;
