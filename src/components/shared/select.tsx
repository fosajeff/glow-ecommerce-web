import {
  createListCollection,
  Field,
  Select,
  Spinner,
  Portal,
  Input,
  FieldRootProps,
} from "@chakra-ui/react";
import { useState, useMemo, forwardRef, useEffect } from "react";

interface CustomSelectProps {
  options: Array<{ value: string; label: string }>;
  label?: string;
  placeholder?: string;
  required?: boolean;
  isLoading?: boolean;
  formErrorMessage?: string;
  fieldRootProps?: FieldRootProps;
  value?: string;
  onChange?: (value: string) => void;
  hideSearch?: boolean;
  searchPlaceholder?: string;
}

export const CustomSelect = forwardRef<HTMLInputElement, CustomSelectProps>(
  (
    {
      options,
      label,
      placeholder = "Select an option",
      required,
      isLoading,
      hideSearch = false,
      formErrorMessage,
      fieldRootProps,
      value,
      onChange,
      searchPlaceholder = "Search...",
      ...props
    },
    ref
  ) => {
    // Determine border color based on invalid state
    const borderColor = fieldRootProps?.invalid ? "red.500" : "#5757574D";
    const focusBorderColor = fieldRootProps?.invalid ? "red.500" : "primary";

    const [searchTerm, setSearchTerm] = useState("");
    const [filteredOptions, setFilteredOptions] = useState(options);

    useEffect(() => {
      if (searchTerm) {
        const filtered = options.filter((option) =>
          option.label.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredOptions(filtered);
      } else {
        setFilteredOptions(options);
      }
    }, [searchTerm, options]);

    const collection = useMemo(() => {
      return createListCollection({
        items: filteredOptions ?? [],
        itemToString: (item) => item.label,
        itemToValue: (item) => item.value,
      });
    }, [filteredOptions]);

    return (
      <Field.Root {...fieldRootProps}>
        {label ? (
          <Field.Label
            color={"#575757"}
            fontWeight={600}
            fontSize={{ base: "14px", sm: "16px" }}
          >
            {label} {required ? <span style={{ color: "red" }}>*</span> : null}
          </Field.Label>
        ) : null}

        <Select.Root
          collection={collection}
          value={value ? [value] : []}
          onValueChange={(details) => onChange?.(details.value[0])}
          {...props}
        >
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger
              borderRadius={"20px"}
              focusRingColor={focusBorderColor}
              borderColor={borderColor}
            >
              <Select.ValueText
                placeholder={placeholder}
                style={{
                  width: "100%",
                  height: "44px",
                  borderRadius: "20px",
                  borderColor: "#5757574D",
                  padding: "0 4px",
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "var(--bg-inputBody)",
                }}
              />
            </Select.Trigger>
            <Select.IndicatorGroup>
              {isLoading && (
                <Spinner size="xs" borderWidth="1.5px" color="fg.muted" />
              )}
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          {/* <Portal> */}
          <Select.Positioner>
            <Select.Content
              style={{
                borderRadius: "12px",
                boxShadow: "md",
                backgroundColor: "white",
                zIndex: "dropdown",
                maxHeight: "300px",
                overflowY: "auto",
                padding: "8px 4px",
              }}
            >
              {/* Search Input */}
              {!hideSearch && (
                <div style={{ padding: "8px" }}>
                  <Input
                    placeholder={searchPlaceholder}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    borderRadius={"20px"}
                    height={"30px"}
                    focusRingColor={"primary"}
                    borderColor={"#5757574D"}
                    _placeholder={{
                      fontWeight: 400,
                      color: "#8A8888",
                    }}
                  />
                </div>
              )}
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <Select.Item
                    item={option}
                    key={option.value}
                    style={{
                      padding: "8px 16px",
                      cursor: "pointer",
                    }}
                  >
                    {option.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))
              ) : (
                <div
                  style={{
                    padding: "8px 16px",
                    color: "gray.500",
                    textAlign: "center",
                  }}
                >
                  No options found
                </div>
              )}
            </Select.Content>
          </Select.Positioner>
          {/* </Portal> */}
        </Select.Root>
        <Field.ErrorText>{formErrorMessage}</Field.ErrorText>
      </Field.Root>
    );
  }
);

CustomSelect.displayName = "CustomSelect";
