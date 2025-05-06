import { Button, Flex, Image, Separator, Stack, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";

interface Props {
  order: {
    orderId: string;
    date: string;
    orderItems: string[];
  };
}

const OrderCard = ({ order }: Props) => {
  const router = useRouter();

  const handleViewDetails = () => {
    router.push(`/order-details?id=${order?.orderId}`);
  };

  return (
    <Stack
      border={"1px solid #1E1E1E4D"}
      borderRadius={"3xl"}
      gap={4}
      p={{ base: 3, sm: 5 }}
    >
      <Flex align={"flex-start"} justify={"space-between"}>
        <Stack gap={0} spaceY={0}>
          <Text
            color={"#575757"}
            fontWeight={700}
            fontSize={{ base: "12px", sm: "16px" }}
          >
            Order ID: <Text as={"span"}>{order.orderId}</Text>
          </Text>
          <Text
            color={"#575757"}
            fontWeight={400}
            fontSize={{ base: "12px", sm: "14px" }}
          >
            {order.date}
          </Text>
        </Stack>
        <Button
          borderRadius={"20px"}
          color={"white"}
          bg={"primary"}
          fontSize={{ base: "12px", sm: "14px" }}
          fontWeight={500}
          onClick={handleViewDetails}
          height={"auto"}
          py={{ base: 1, sm: 2 }}
        >
          View order
        </Button>
      </Flex>
      <Separator />
      <Flex gap={6} align={"center"}>
        {order.orderItems?.map((item, index) => (
          <Image
            key={index}
            src={item}
            width={"64px"}
            height={"64px"}
            borderRadius={"10px"}
          />
        ))}
        <Text
          color={"#575757"}
          fontWeight={500}
          fontSize={{ base: "12px", sm: "16px" }}
        >
          +5 more
        </Text>
      </Flex>
    </Stack>
  );
};

export default OrderCard;
