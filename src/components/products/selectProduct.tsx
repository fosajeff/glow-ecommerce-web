"use client";

import {
  Avatar,
  HStack,
  Select,
  Text,
  createListCollection,
  useSelectContext,
} from "@chakra-ui/react";
import { Stock } from "@/utils/types"; // Adjust the import path as needed
import { useEffect, useState } from "react";

interface StockSelectProps {
  stocks: Stock[];
  onStockSelect: (selectedStock: Stock | null) => void;
  defaultValue?: string;
}

const SelectValue = () => {
  const select = useSelectContext();
  const items = select.selectedItems as Array<{
    name: string;
    images: string[];
  }>;

  // Add null checks and fallback values
  const selectedItem = items?.[0];
  const name = selectedItem?.name || "Select stock";
  const image = selectedItem?.images?.[0];

  return (
    <Select.ValueText>
      <HStack>
        {image && (
          <Avatar.Root shape="rounded" size="xs">
            <Avatar.Image src={image} alt={name} />
            <Avatar.Fallback name={name} />
          </Avatar.Root>
        )}
        <Text>{name}</Text>
      </HStack>
    </Select.ValueText>
  );
};

export const StockSelect = ({
  stocks,
  onStockSelect,
  defaultValue,
}: StockSelectProps) => {
  // Always use the first stock's ID as default if no defaultValue is provided
  const defaultSelectedId = defaultValue || stocks[0]?.id || null;

  const stockCollection = createListCollection({
    items: stocks.map((stock) => ({
      ...stock,
      id: stock.stock_id,
      name: stock.name,
      avatar: stock.images[0] || "",
    })),
    itemToString: (item) => item.name,
    itemToValue: (item) => item.stock_id,
  });

  const handleSelectionChange = (selectedIds: string[]) => {
    const selectedStockId = selectedIds[0];
    const selectedStock = stocks.find(
      (stock) => stock.stock_id === selectedStockId
    );
    onStockSelect(selectedStock || null);
  };

  return (
    <Select.Root
      collection={stockCollection}
      size="lg"
      width="full"
      defaultValue={defaultSelectedId ? [defaultSelectedId] : undefined}
      positioning={{ sameWidth: true }}
      onValueChange={(val) => handleSelectionChange(val.value)}
    >
      <Select.HiddenSelect />
      <Select.Label>Product</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <SelectValue />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          {stockCollection.items.map((item) => (
            <Select.Item
              item={item}
              key={item.stock_id}
              justifyContent="flex-start"
            >
              <Avatar.Root shape="rounded" size="2xs">
                <Avatar.Image src={item.images[0]} alt={item.name} />
                <Avatar.Fallback name={item.name} />
              </Avatar.Root>
              {item.name} - ₦{item.price.toLocaleString()}
              <Select.ItemIndicator />
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  );
};
