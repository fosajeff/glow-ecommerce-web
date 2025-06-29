import EmptyItem from "@/components/shared/emptyItem";
import SectionWrapper from "@/components/shared/sectionWrapper";
import Store from "@/components/stores/store";
import { getBranchesFn } from "@/features/addresses/addressesApi";
import { IBranch } from "@/utils/types";
import { Separator, Stack } from "@chakra-ui/react";
import React from "react";

const StoreSection = async () => {
  let branchList: IBranch[] = [];

  try {
    const branches = await getBranchesFn();
    branchList = branches?.data?.data || [];
  } catch (error) {
    console.error("❌ Failed to fetch branches:", error);
  }

  if (!branchList || branchList?.length < 1) {
    return (
      <Stack py={8}>
        <EmptyItem>No store locations available!</EmptyItem>
      </Stack>
    );
  }

  const locations = branchList
    ?.filter((branch) => branch.country !== "Ghana")
    ?.map((branch) => {
      return {
        title: branch?.name,
        address: `${branch?.address ?? ""}, ${branch?.city}, ${
          branch?.state
        }, ${branch?.country}`,
      };
    });

  return (
    <SectionWrapper bg="white">
      <Stack width={"full"} justify={"center"} align={"center"} my={12}>
        <Stack gap={12} maxWidth={{ base: "full", md: "810px" }}>
          <Stack separator={<Separator />} spaceY={6}>
            {locations?.map((store) => (
              <Store
                key={store?.title}
                title={store?.title}
                address={store?.address}
                location={""}
              />
            ))}
          </Stack>
        </Stack>
      </Stack>
    </SectionWrapper>
  );
};

export default StoreSection;
