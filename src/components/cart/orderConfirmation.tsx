"use client";

import {
  Box,
  Button,
  Checkbox,
  Flex,
  HStack,
  Image,
  Input,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import React, { ReactNode, useState } from "react";
import { CartItemSmall } from "./cartItem";
import { CustomDialog, MessageDialog } from "../shared/dialog";
import { CustomInput, CustomTextArea } from "../shared/inputs";
import { CustomSelect } from "../shared/select";
import { HiOutlineCheck } from "react-icons/hi";

type Props = {};

const OrderConfirmation = (props: Props) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [isSuccessful, setIsSuccessful] = useState(false);
  const [isOrderSuccessful, setIsOrderSuccessful] = useState(false);
  const [checked, setChecked] = useState(false);
  return (
    <>
      <Stack my={"40px"} width={"full"}>
        <Flex width={"full"} gap={10} align={"flex-start"}>
          <Stack width={"full"} spaceY={4}>
            {/* Billing details */}
            <Stack
              border={"1px solid #1E1E1E4D"}
              borderRadius={"3xl"}
              gap={6}
              p={5}
            >
              <Text
                color={"#1E1E1E"}
                fontWeight={700}
                fontSize={{ base: "18px", sm: "20px" }}
              >
                Shipping details
              </Text>

              <Flex justify={"space-between"}>
                <Stack>
                  <HStack gap={6}>
                    <Text
                      fontWeight={500}
                      color={"#1E1E1E"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      Abimbola Baderin
                    </Text>
                    <Text
                      fontWeight={400}
                      color={"#575757"}
                      fontSize={{ base: "14px", sm: "16px" }}
                    >
                      +234 08046735267
                    </Text>
                  </HStack>

                  <Text
                    maxWidth={"313px"}
                    fontWeight={400}
                    color={"#575757"}
                    fontSize={{ base: "14px", sm: "16px" }}
                  >
                    Lekki gardens horizon 2, meadow hall way. Eti Osa, Lagos
                    state, Nigeria, 105102
                  </Text>
                </Stack>
                <Button
                  borderRadius={"xl"}
                  px={6}
                  color={"#1E1E1E"}
                  fontWeight={600}
                  variant={"outline"}
                  onClick={() => setIsDialogOpen(true)}
                >
                  Edit
                </Button>
              </Flex>
            </Stack>

            {/* Items details */}
            <Stack
              border={"1px solid #1E1E1E4D"}
              borderRadius={"3xl"}
              gap={6}
              p={5}
            >
              <Text
                color={"#1E1E1E"}
                fontWeight={700}
                fontSize={{ base: "18px", sm: "20px" }}
              >
                Items details
              </Text>

              <Flex gap={8}>
                <CartItemSmall
                  product={{
                    id: "1",
                    name: "Small Brightening Milk Glowing Soap",
                    price: 0,
                    image: "/product1.webp",
                    description: "",
                  }}
                />
                <CartItemSmall
                  product={{
                    id: "1",
                    name: "Small Brightening Milk Glowing Soap",
                    price: 0,
                    image: "/product2.webp",
                    description: "",
                  }}
                />
              </Flex>
            </Stack>
          </Stack>

          {/* Summary */}
          <Stack
            border={"1px solid #1E1E1E4D"}
            borderRadius={"3xl"}
            gap={4}
            p={5}
            minWidth={"444px"}
          >
            <Stack spaceY={1}>
              <Text
                color={"#1E1E1E"}
                fontWeight={700}
                fontSize={{ base: "14px", sm: "18px" }}
              >
                Summary
              </Text>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Sub total
                </Text>
                <Text
                  fontWeight={600}
                  color={"#1E1E1E"}
                  fontSize={{ base: "16px", sm: "18px" }}
                >
                  ₦78,000.00
                </Text>
              </HStack>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Delivery fee
                </Text>
                <Text
                  fontWeight={600}
                  color={"#1E1E1E"}
                  fontSize={{ base: "16px", sm: "18px" }}
                >
                  ₦5,000.00
                </Text>
              </HStack>
              <HStack justify={"space-between"}>
                <Text
                  fontWeight={400}
                  color={"#575757"}
                  fontSize={{ base: "14px", sm: "16px" }}
                >
                  Discount
                </Text>
                <Text
                  fontWeight={600}
                  color={"#EE3B3B"}
                  fontSize={{ base: "16px", sm: "18px" }}
                >
                  -₦347.00
                </Text>
              </HStack>
            </Stack>

            <Stack spaceY={2}>
              <Box mt={4} width={"full"} height={"1px"} bg={"#1E1E1E4D"} />
              <HStack justify={"space-between"}>
                <Input
                  type="text"
                  placeholder="Coupon code"
                  width={"full"}
                  height={{ base: "40px", sm: "40px", md: "44px" }}
                  borderRadius={"20px"}
                  focusRingColor={"primary"}
                  borderColor={"#5757574D"}
                  _placeholder={{
                    color: "#9A9A9A",
                    fontSize: "14px",
                  }}
                />

                <Button
                  border={"1px solid #3A6E3D4D"}
                  color={"primary"}
                  borderRadius={"20px"}
                  bg={"secondary"}
                  fontSize={{ base: "14px", sm: "16px" }}
                  fontWeight={600}
                >
                  Apply
                </Button>
              </HStack>
              <Button
                borderRadius={"20px"}
                color={"white"}
                bg={"primary"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
                onClick={() => setIsDisclaimerOpen(true)}
              >
                Pay to order
              </Button>
            </Stack>

            <Stack mt={4} spaceY={2}>
              <Text
                textAlign={"center"}
                fontWeight={400}
                color={"#575757"}
                fontSize={"14px"}
              >
                Debit card - Paystack
              </Text>
              <HStack justify={"center"} gap={8}>
                <Image src="/master.svg" width={"89px"} height={"16px"} />
                <Image src="/visa.svg" width={"47px"} height={"16px"} />
                <Image src="/verve.svg" width={"46px"} height={"16px"} />
              </HStack>
            </Stack>
          </Stack>
        </Flex>
      </Stack>

      {/* Edit dialog */}
      <CustomDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Shipping Information"
        size="lg"
        footer={
          <HStack gap={4} width="full">
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              color={"white"}
              bg={"primary"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              onClick={() => setIsSuccessful(true)}
            >
              Proceed
            </Button>
          </HStack>
        }
      >
        <Stack spaceY={4}>
          <CustomInput
            label="First Name"
            inputProps={{
              placeholder: "Enter first name",
            }}
          />
          <CustomInput
            label="Last Name"
            inputProps={{
              placeholder: "Enter last name",
            }}
          />
          <CustomInput
            label="IG Handle"
            inputProps={{
              placeholder: "Enter instagram handle",
            }}
          />
          <CustomInput
            label="Email"
            inputProps={{
              type: "email",
              placeholder: "Enter email address",
            }}
          />
          <CustomInput
            label="Phone"
            inputProps={{
              type: "tel",
              placeholder: "080xxxxxxxx",
            }}
          />

          <Flex gap={6}>
            <CustomSelect
              options={[
                { value: "1", label: "Nigeria" },
                { value: "2", label: "Ghana" },
                { value: "3", label: "South Africa" },
              ]}
              label="Country"
              placeholder="Select country"
              searchPlaceholder="Search country..."
              // value={country}
              // onChange={(value) => setCountry(value)}
            />
            <CustomSelect
              options={[
                { value: "1", label: "Lagos" },
                { value: "2", label: "Accra" },
                { value: "3", label: "Dublin" },
              ]}
              label="State"
              placeholder="Select state"
              searchPlaceholder="Search state..."
              // value={country}
              // onChange={(value) => setCountry(value)}
            />
          </Flex>

          <Flex gap={6}>
            <CustomInput
              label="Town / City"
              inputProps={{
                placeholder: "Enter town or city",
              }}
            />
            <CustomInput
              label="ZIP Code"
              inputProps={{
                placeholder: "Enter ZIP code",
              }}
            />
          </Flex>
          <CustomTextArea
            label="Street Address"
            textAreaProps={{
              placeholder: "Enter detailed address",
              height: "100px",
            }}
          />
        </Stack>
      </CustomDialog>

      {/* Disclaimer dialog */}
      <CustomDialog
        isOpen={isDisclaimerOpen}
        onOpenChange={setIsDisclaimerOpen}
        title="Disclaimer"
        size="xl"
        footer={
          <Stack width={"full"} spaceY={4}>
            <Checkbox.Root
              checked={checked}
              onCheckedChange={(e) => setChecked(!!e.checked)}
              colorPalette={"green"}
              size={"sm"}
            >
              <Checkbox.HiddenInput />
              <Checkbox.Control
                _checked={{
                  bg: "primary",
                  borderColor: "primary",
                  color: "white",
                }}
              >
                <HiOutlineCheck />
              </Checkbox.Control>
              <Checkbox.Label
                fontSize={"16px"}
                fontWeight={400}
                color={"#575757"}
              >
                I understand and wish to proceed with this order
              </Checkbox.Label>
            </Checkbox.Root>

            <HStack gap={4} width="full">
              <Button
                flex={1}
                borderRadius={"20px"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
                variant="outline"
                onClick={() => setIsDisclaimerOpen(false)}
              >
                Cancel
              </Button>
              <Button
                flex={1}
                borderRadius={"20px"}
                color={"white"}
                bg={"primary"}
                fontSize={{ base: "14px", sm: "16px" }}
                fontWeight={600}
                disabled={!checked}
                onClick={() => {
                  setIsDisclaimerOpen(false);
                  setIsOrderSuccessful(true);
                }}
              >
                Proceed to pay
              </Button>
            </HStack>
          </Stack>
        }
      >
        <Stack separator={<Separator />} spaceY={4}>
          <DisclaimerContent title="Refund Policy">
            <Text>
              All sales are final. Due to sanitary concerns, we do not offer
              exchanges either.
            </Text>
          </DisclaimerContent>
          <DisclaimerContent title="DELIVERY NOTICE">
            <Text>
              Your package will be delivered within a month. This is a
              worst-case scenario as orders can come earlier than this.
            </Text>
          </DisclaimerContent>
          <DisclaimerContent title="DISCLAIMER">
            <Text>
              Thank you for choosing Jenny's Glow Skincare. We sell organic
              skincare products that are made with all-natural/organic
              ingredients, which have been tested and approved by NAFDAC
              (National Agency for Food and Drug Administration and Control) in
              Nigeria. It is always advisable to get a skin recommendation
              before purchasing any new skincare products to ensure that you get
              good results. It is also very important to know whether or not you
              have sensitive skin.
            </Text>
          </DisclaimerContent>
          <DisclaimerContent title="WARNING">
            <Text>
              For External use only, if irritation occurs stop using
              immediately.Store in a cool and dry place away from sunlight. If
              you are uncertain about possible skin sensitivity, please do a
              patch test before use or consult with your healthcare
              professional. If you experience sensitivity or allergic reaction,
              please discontinue use and seek medical attention. Jenny’s Glow
              makes no claim to cure or prevent any disease or medical problem
              and is not intended to substitute any other therapy or medical
              advice. Do not disregard medical advice or delay seeking medical
              advice because of information that you've seen on the Jenny’s Glow
              website or social media platforms.
            </Text>
            <Text>
              {" "}
              From time to time, Jenny’s Glow will advertise testimonials from
              our customers for illustration purposes only. These testimonials
              photos/videos are from real customers showing the results they
              achieved by using our skincare products. They are not intended to
              guarantee that current or future customers will achieve the same
              results. Results will vary especially because each individual's
              skin type is different. As you purchase products, you fully agree
              that there is no guarantee as to the specific outcome or results
              that you can achieve from these products. You agree to absolve us
              from any liability or loss to you or any other person that may
              occur from the use of the products that you purchase and receive
              from this skincare brand.
            </Text>
          </DisclaimerContent>
          <DisclaimerContent title="Tracking">
            <Text>
              Once your order has been shipped, you will be provided a tracking
              number that can be used to track the status of the delivery.
              Please monitor the status of your delivery closely and ensure that
              you retrieve the package as soon as it is delivered to the
              address. Signature confirmation is required for DHL deliveries.{" "}
            </Text>
          </DisclaimerContent>
          <DisclaimerContent title="Lost Package">
            <Text>
              If you did not find your package after it was marked as
              'delivered', please ask around your neighborhood if someone has
              received your package on your behalf. Also, please report the
              issue to us immediately via email info@jennysglowng.com.
              Jennysglownigeria will NOT be held responsible for incorrect
              mailing address provided by the customer or lost/stolen packages.
            </Text>
          </DisclaimerContent>
          <DisclaimerContent title="Returned Package">
            <Text>
              If your package has been returned to our office due to an
              incorrect address you provided, you will be contacted by
              Jennysglownigeria via phone or email. Please note, you will be
              responsible for paying another shipping to delivery fee to reship
              the package.
            </Text>
          </DisclaimerContent>
          <DisclaimerContent title="Duty/Customs fee">
            <Text>
              Some international countries requires customers to pay for
              duty/customs fee to receive their package. The amount on the fees
              depends on the country's rules and regulations. This amount is NOT
              included in your delivery fee paid to Jenny’s glow. Once notified
              about this duty/customs fee, please follow-up with them and make
              your payment immediately so that your package can be delivered to
              you.
            </Text>
          </DisclaimerContent>
        </Stack>
      </CustomDialog>

      {/* Success dialog */}
      <MessageDialog
        isOpen={isSuccessful}
        onOpenChange={setIsSuccessful}
        title="Success"
        size="md"
        type="success"
      >
        <Stack spaceY={6}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            Delivery address updated!
          </Text>
          <Button
            borderRadius={"20px"}
            fontSize={{ base: "14px", sm: "16px" }}
            fontWeight={600}
            variant="outline"
            onClick={() => setIsSuccessful(false)}
          >
            Continue
          </Button>
        </Stack>
      </MessageDialog>

      {/* Order Success dialog */}
      <MessageDialog
        isOpen={isOrderSuccessful}
        onOpenChange={setIsOrderSuccessful}
        title="Success"
        size="md"
        type="success"
        closeOnInteractOutside={false}
      >
        <Stack spaceY={6} width={"full"}>
          <Text
            textAlign={"center"}
            fontWeight={400}
            fontSize={"16px"}
            color={"#575757"}
          >
            We will email your tracking ID once it is available!
          </Text>

          <Stack spaceY={4} separator={<Separator />}>
            <HStack justify={"space-between"}>
              <Text
                fontWeight={400}
                color={"#575757"}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Order ID:
              </Text>
              <Text fontWeight={600} fontSize={{ base: "14px", sm: "16px" }}>
                Order/12345
              </Text>
            </HStack>
            <HStack justify={"space-between"}>
              <Text
                fontWeight={400}
                color={"#575757"}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Name:
              </Text>
              <Text fontWeight={600} fontSize={{ base: "14px", sm: "16px" }}>
                Abimbola Baderin
              </Text>
            </HStack>
            <HStack justify={"space-between"}>
              <Text
                fontWeight={400}
                color={"#575757"}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Address:
              </Text>
              <Text
                fontWeight={600}
                fontSize={{ base: "14px", sm: "16px" }}
                maxWidth={"321px"}
              >
                Lekki gardens horizon 2, meadow hall way. Eti Osa, Lagos state,
                Nigeria, 105102
              </Text>
            </HStack>
            <HStack justify={"space-between"}>
              <Text
                fontWeight={400}
                color={"#575757"}
                fontSize={{ base: "14px", sm: "16px" }}
              >
                Amount Paid:
              </Text>
              <Text
                fontWeight={600}
                fontSize={{ base: "14px", sm: "16px" }}
                maxWidth={"321px"}
              >
                ₦96,000.59
              </Text>
            </HStack>
          </Stack>
          <Separator />
          <HStack width={"full"} gap={4}>
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              variant="outline"
              onClick={() => setIsOrderSuccessful(false)}
            >
              Go to Shop
            </Button>
            <Button
              flex={1}
              borderRadius={"20px"}
              fontSize={{ base: "14px", sm: "16px" }}
              fontWeight={600}
              bg={"primary"}
              color="#FFFFFF"
              onClick={() => setIsOrderSuccessful(false)}
            >
              Go to Order
            </Button>
          </HStack>
        </Stack>
      </MessageDialog>
    </>
  );
};

export default OrderConfirmation;

interface DisclaimerContent {
  title: string;
  children: ReactNode;
}

const DisclaimerContent = ({ title, children }: DisclaimerContent) => {
  return (
    <Stack spaceY={2}>
      <Text
        fontWeight={600}
        fontSize={{ base: "16px", sm: "18px" }}
        color={"#1E1E1E"}
        textTransform={"uppercase"}
      >
        {title}
      </Text>
      <Stack
        fontWeight={400}
        fontSize={{ base: "14px", sm: "16px" }}
        color={"#575757"}
        spaceY={2}
      >
        {children}
      </Stack>
    </Stack>
  );
};
