import { Order } from "@/utils/types";
import CustomTag, { getOrderTagValue } from "@/components/shared/tag";
import { Box, Button, Flex, Image, Separator, Stack, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import moment from "moment";
import { useDispatch } from "react-redux";
import { setOrder } from "@/features/orders/orderSlice";

interface Props {
  order: Order;
}

const OrderCard = ({ order }: Props) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const handleViewDetails = () => {
    dispatch(setOrder(order));
    router.push(`/order-details?orderId=${order?.orderNumber}`);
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
            Order ID: <Text as={"span"}>{order?.orderNumber}</Text>
          </Text>
          <Text
            color={"#575757"}
            fontWeight={400}
            fontSize={{ base: "12px", sm: "14px" }}
          >
            {moment(order?.createdAt).format("MMM D, YYYY")}
          </Text>
          {(order?.status === "BOOKED" || order?.status === "CANCELLED") && (
            <Box mt={2}>
              <CustomTag value={getOrderTagValue(order)} />
            </Box>
          )}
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
        {order?.stocks?.slice(0, 3)?.map((item, index) => (
          <Image
            key={index}
            src={item?.images[0]}
            alt={item?.name}
            width={"64px"}
            height={"64px"}
            borderRadius={"10px"}
          />
        ))}

        {order?.stocks && order.stocks.length > 4 && (
          <Text
            color={"#575757"}
            fontWeight={500}
            fontSize={{ base: "12px", sm: "16px" }}
          >
            +{order.stocks.length - 4} more
          </Text>
        )}
      </Flex>
    </Stack>
  );
};

export default OrderCard;
