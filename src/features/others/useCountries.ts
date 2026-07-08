import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { getCountriesFn } from "./otherApi";
import { ISelectOptions } from "@/utils/types";

export const useCountries = () => {
  const {
    data: countriesResponse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["countries"],
    queryFn: getCountriesFn,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours - countries don't change often
    gcTime: 1000 * 60 * 60 * 24, // 24 hours cache
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  const countries = countriesResponse?.data || [];

  const countryOptions: ISelectOptions[] = useMemo(
    () =>
      countries.map((country) => ({
        label: country.name,
        value: country.name,
      })),
    [countries],
  );

  return {
    countries,
    countryOptions,
    isLoading,
    error,
  };
};
