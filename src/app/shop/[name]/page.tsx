import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ProductDetails from "@/sections/productDetails/productDetails";
import { getProductByNameFn } from "@/features/product/productApi";
import { IProduct } from "@/utils/types";
import RelatedProducts from "@/sections/relatedProducts";

export default async function ShopProductPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;

  let product: IProduct | null = null;

  try {
    const response = await getProductByNameFn(name);
    product = response?.data?.data?.[0] || null;
  } catch (error) {
    console.error(`❌ Failed to fetch product with ID ${name}:`, error);
  }

  return (
    <>
      <Header />
      <PageHeader
        title={`${product?.name || "Product Detail"}`}
        pages={[
          "Shop",
          `${product?.category?.name || "Product Detail"}`,
          `${product?.name || "Product Detail"}`,
        ]}
      />
      <ProductDetails product={product} />
      <RelatedProducts title="Related Products" />
      <Footer />
    </>
  );
}
