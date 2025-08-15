import Footer from "@/components/shared/footer";
import Header from "@/components/shared/header";
import PageHeader from "@/components/shared/pageHeader";
import ProductDetails from "@/sections/productDetails/productDetails";
import { getProductByNameFn } from "@/features/product/productApi";
import { IProduct } from "@/utils/types";
import RelatedProducts from "@/sections/relatedProducts";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;
  const product = await getProductByNameFn(name).then(
    (res) => res?.data?.data?.[0]
  );

  if (!product) {
    return {
      title: "Product Not Found | Jenny's Glow",
      description: "This product is no longer available",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: `${product.name} | ${
      product.category?.name || "Beauty Product"
    } | Jenny's Glow`,
    description: product.description
      ? `${product.description.substring(0, 160)}...`
      : `Premium ${
          product.category?.name || "beauty product"
        } available at Jenny's Glow`,
    keywords: [
      product.name,
      product.category?.name || "",
      "buy online",
      "Nigeria",
      "skincare",
      "beauty products",
      "cosmetics",
    ],
    openGraph: {
      title: `${product.name} | Jenny's Glow`,
      description: product.description?.substring(0, 200) || "",
      url: `https://jennysglow.com/shop/${name}`,
      type: "website",
      images: product.images?.length
        ? [
            {
              url: product.images[0],
              width: 800,
              height: 600,
              alt: product.name,
            },
          ]
        : undefined,

      siteName: "Jenny's Glow",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Jenny's Glow`,
      description: product.description?.substring(0, 200) || "",
      images: product.images?.length ? [product.images[0]] : undefined,
    },
    alternates: {
      canonical: `https://jennysglow.com/shop/${name}`,
    },
  };
}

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
      {product ? (
        <>
          <PageHeader
            title={product.name}
            pages={[
              "Shop",
              product.category?.name || "Product Detail",
              product.name,
            ]}
          />
          <ProductDetails product={product} />
          <RelatedProducts title="Related Products" />
        </>
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "60vh",
            padding: "2rem",
            textAlign: "center",
          }}
        >
          <h1
            style={{ fontSize: "2rem", marginBottom: "1rem", color: "#1E1E1E" }}
          >
            Product Not Found
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#686868",
              marginBottom: "2rem",
            }}
          >
            Sorry, the product you're looking for doesn't exist or has been
            removed.
          </p>
          <a
            href="/shop"
            style={{
              padding: "12px 24px",
              backgroundColor: "#97a97c",
              color: "white",
              textDecoration: "none",
              borderRadius: "25px",
              fontSize: "1rem",
              fontWeight: "500",
            }}
          >
            Back to Shop
          </a>
        </div>
      )}
      <Footer />
    </>
  );
}
