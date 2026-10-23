"use client";

import EmptyItem from "@/components/shared/emptyItem";
import LoadingItem from "@/components/shared/loadingItem";
import SectionWrapper from "@/components/shared/sectionWrapper";
import Store from "@/components/stores/store";
import { getBranchesFn } from "@/features/addresses/addressesApi";
import { IBranch } from "@/utils/types";
import { Separator, Stack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import React from "react";

const StoreSection = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["branches"],
    queryFn: getBranchesFn,
  });

  const branchList: IBranch[] = data?.data?.data || [];

  const locations =
    branchList
      ?.filter((branch) => branch.country !== "Ghana")
      ?.map((branch) => ({
        title: branch.name,
        address: `${branch.address ?? ""}, ${branch.city}, ${branch.state}, ${
          branch.country
        }`,
        mapEmbedUrl: branch.mapEmbedUrl,
      })) || [];

  if (isLoading) {
    return (
      <Stack py={8}>
        <LoadingItem>Loading store locations...</LoadingItem>
      </Stack>
    );
  }

  if (isError || locations.length === 0) {
    return (
      <Stack py={8}>
        <EmptyItem>No store locations available!</EmptyItem>
      </Stack>
    );
  }

  return (
    <SectionWrapper bg="white">
      <Stack width="full" justify="center" align="center" my={12}>
        <Stack gap={12} maxWidth={{ base: "full", md: "810px" }}>
          <Stack separator={<Separator />} gap={6}>
            {locations?.map((store) => (
              <Store
                key={store.title}
                title={store.title}
                address={store.address}
                mapEmbedUrl={store.mapEmbedUrl}
                location=""
              />
            ))}
          </Stack>
        </Stack>
      </Stack>
    </SectionWrapper>
  );
};

export default StoreSection;
