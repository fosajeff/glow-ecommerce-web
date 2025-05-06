import { useState } from "react";
import {
  InputProps,
  Input,
  TextareaProps,
  FieldRootProps,
  Textarea,
  Field,
} from "@chakra-ui/react";
import { InputGroup } from "../ui/input-group";
import { LuEye, LuEyeOff } from "react-icons/lu";

export const CustomInput = ({
  inputProps,
  formErrorMessage,
  fieldRootProps,
  label,
  ref,
  required,
}: {
  inputProps: InputProps;
  fieldRootProps?: FieldRootProps;
  formErrorMessage?: string;
  label?: string;
  ref?: any;
  required?: boolean;
}) => {
  const [show, setShow] = useState(false);
  const handleClick = () => setShow(!show);

  // Determine border color based on invalid state
  const borderColor = fieldRootProps?.invalid ? "red.500" : "#5757574D";
  const focusBorderColor = fieldRootProps?.invalid ? "red.500" : "primary";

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

      {inputProps.type === "password" ? (
        <InputGroup
          endElement={
            <div onClick={handleClick} style={{ cursor: "pointer" }}>
              {show ? <LuEyeOff size={16} /> : <LuEye size={16} />}
            </div>
          }
          width={"full"}
        >
          <Input
            {...inputProps}
            pr="4.5rem"
            type={show ? "text" : "password"}
            size={"lg"}
            borderRadius={"20px"}
            focusRingColor={focusBorderColor}
            borderColor={borderColor}
            _placeholder={{
              fontWeight: 400,
              color: "#8A8888",
              fontSize: "14px",
            }}
            _disabled={{
              color: "blackAlpha.700",
              cursor: "not-allowed",
            }}
            bg={"bg.inputBody"}
          />
        </InputGroup>
      ) : (
        <Input
          size={"lg"}
          borderRadius={"20px"}
          focusRingColor={focusBorderColor}
          borderColor={borderColor}
          _placeholder={{
            fontWeight: 400,
            color: "#8A8888",
            fontSize: "14px",
          }}
          _disabled={{
            color: "blackAlpha.700",
            cursor: "not-allowed",
          }}
          ref={ref}
          {...inputProps}
        />
      )}
      <Field.ErrorText>{formErrorMessage}</Field.ErrorText>
    </Field.Root>
  );
};

export const CustomTextArea = ({
  fieldRootProps,
  textAreaProps,
  formErrorMessage,
  label,
  required,
}: {
  textAreaProps: TextareaProps;
  fieldRootProps?: FieldRootProps;
  formErrorMessage?: string;
  label?: string;
  required?: boolean;
}) => {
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

      <Textarea
        size={"lg"}
        borderRadius={"20px"}
        focusRingColor={"primary"}
        borderColor={"#5757574D"}
        _placeholder={{
          fontWeight: 400,
          color: "#8A8888",
          fontSize: "14px",
        }}
        _disabled={{
          color: "blackAlpha.700",
          cursor: "not-allowed",
        }}
        {...textAreaProps}
      />

      <Field.ErrorText>{formErrorMessage}</Field.ErrorText>
    </Field.Root>
  );
};
