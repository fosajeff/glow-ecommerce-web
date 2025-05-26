import {
  Box,
  Text,
  useBreakpointValue,
  Steps,
  Timeline,
} from "@chakra-ui/react";
import { LuCheck, LuPackage, LuShip, LuClock } from "react-icons/lu";

// Order statuses
type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED";

interface OrderStatusTrackerProps {
  status: OrderStatus;
}

const OrderStatusTracker = ({ status }: OrderStatusTrackerProps) => {
  const isMobile = useBreakpointValue({ base: true, md: false });

  const getCurrentStep = () => {
    switch (status) {
      case "PENDING":
        return 1;
      case "SHIPPED":
        return 2;
      case "DELIVERED":
        return 4;
      default:
        return 0;
    }
  };

  const steps = [
    {
      title: "Order Paid",
      description: "We have received your payment",
      icon: <LuCheck />,
    },
    {
      title: "Ongoing",
      description: "We are processing your order",
      icon: <LuCheck />,
    },
    {
      title: "Shipped",
      description: "On the way",
      icon: <LuCheck />,
    },
    {
      title: "Order Completed",
      description: "Delivered to destination",
      icon: <LuCheck />,
    },
  ];
  const getActiveIndex = (status: string) => {
    if (status === "PENDING") return 1;
    if (status === "SHIPPED") return 2;
    if (status === "DELIVERED") return 3;
    return 0;
  };
  const activeIndex = getActiveIndex(status);

  if (isMobile) {
    // Timeline view for mobile
    return (
      <Timeline.Root maxW="100%" size="lg" colorPalette={"green"}>
        {steps.map((step, index) => {
          const isActive = index <= activeIndex;
          const textColor = isActive ? "black" : "#ccc";
          const isFutureStep = index > getCurrentStep();

          return (
            <Timeline.Item key={index}>
              <Timeline.Connector>
                <Timeline.Separator />
                <Timeline.Indicator>
                  {isFutureStep ? <LuClock /> : step.icon}
                </Timeline.Indicator>
              </Timeline.Connector>
              <Timeline.Content>
                <Timeline.Title color={textColor}>{step.title}</Timeline.Title>
                <Timeline.Description color={textColor}>
                  {step.description}
                </Timeline.Description>
              </Timeline.Content>
            </Timeline.Item>
          );
        })}
      </Timeline.Root>
    );
  }

  // Stepper view for desktop
  return (
    <Steps.Root
      defaultStep={getCurrentStep()}
      count={steps.length}
      colorPalette={"green"}
    >
      <Steps.List>
        {steps.map((step, index) => {
          const isFutureStep = index > getCurrentStep();
          return (
            <Steps.Item key={index} index={index} title={step.title}>
              <Steps.Indicator
                color={isFutureStep ? "#aaa" : undefined}
                bg={isFutureStep ? "#eee" : undefined}
              >
                {isFutureStep ? <LuClock /> : step.icon}
              </Steps.Indicator>
              <Steps.Title ml={2} color={isFutureStep ? "#aaa" : undefined}>
                {step.title}
              </Steps.Title>
              <Steps.Separator />
            </Steps.Item>
          );
        })}
      </Steps.List>
    </Steps.Root>
  );
};

export default OrderStatusTracker;
