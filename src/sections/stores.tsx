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
        address: `${branch?.address ?? ""}, ${branch?.city}, ${branch?.state}`,
      };
    });

  const stores = [
    {
      title: "Head Office",
      address:
        "113 Airport road, opposite Airport exit gate, by Constantia Hotel, Benin City, Edo State.",
      location: "",
    },
    {
      title: "Lagos Branch I",
      address: "1st Floor, Brasas Plaza, opposite Zenith Bank, Lekki.",
      location: "",
    },
    {
      title: "Lagos Branch II",
      address: "15, Toyin street, close to Polaris Bank, Ikeja, Lagos.",
      location: "",
    },
    {
      title: "Abuja Branch",
      address: "Shop 4, Atkampe street, Chocolate Mall, Wuse 2, Abuja, FCT.",
      location: "",
    },
    {
      title: "Port Harcourt Branch",
      address:
        "75 Tombia extension, GRA Phase 3, opposite Mandela car wash, Port Harcourt, River State.",
      location: "",
    },
    {
      title: "Owerri Branch",
      address: "5 Wethral road opposite polaris Bank",
      location: "",
    },
    // {
    //   title: "Ghana Branch",
    //   address:
    //     "House No. 10 Ashikai Trebi Link GD-185-5684, East Legon (American House), behind Lotus International School, around Kay Billie Klear. ",
    //   location: "",
    // },
  ];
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
