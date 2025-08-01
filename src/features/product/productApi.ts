import API from "@/utils/axios";
import {
  DataResponse,
  GenericResponse,
  IProduct,
  IProductCategory,
  IProductQueryParams,
  IProductStatsResponse,
  ProductApiResponse,
} from "@/utils/types";

export const getFeaturedProductsFn = async () => {
  const response = await API.get<GenericResponse<DataResponse<IProduct[]>>>(
    `/stocks/online-store?page=1&limit=20&featured=true`,
    {
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    }
  );
  return response.data;
};

export const getProductCategoriesFn = async () => {
  const response = await API.get<
    GenericResponse<DataResponse<IProductCategory[]>>
  >(`/categories?page=1&limit=100`, {
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });
  return response.data;
};

export const getBestSellerProductsFn = async () => {
  const response = await API.get<IProductStatsResponse>(
    `/sales/most-performing-online-store`,
    {
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    }
  );
  return response.data;
};

export const getProductByIdFn = async (id: string) => {
  const response = await API.get<GenericResponse<IProduct>>(
    `/stocks/online-store/${id}`
  );
  return response.data;
};

export const getProductByNameFn = async (name: string) => {
  const response = await API.get<GenericResponse<DataResponse<IProduct[]>>>(
    `/stocks/online-store?name=${name}`
  );
  return response.data;
};

export const getOnlineStockFn = async (params: IProductQueryParams) => {
  const searchParams = new URLSearchParams();

  if (params.page) searchParams.append("page", params.page.toString());
  if (params.limit) searchParams.append("limit", params.limit.toString());
  if (params.category) searchParams.append("category", params.category);
  if (params.name) searchParams.append("name", params.name);
  if (params.featured) searchParams.append("featured", params.featured);
  if (params.sortBy) searchParams.append("sortBy", params.sortBy);
  if (params.sortDirection)
    searchParams.append("sortDirection", params.sortDirection);
  if (params.startPrice) searchParams.append("startPrice", params.startPrice);
  if (params.endPrice) searchParams.append("endPrice", params.endPrice);

  const response = await API.get<GenericResponse<ProductApiResponse>>(
    `/stocks/online-store?${searchParams.toString()}`,
    {
      headers: {
        "Cache-Control": "no-cache",
        Pragma: "no-cache",
      },
    }
  );

  return response.data;
};
