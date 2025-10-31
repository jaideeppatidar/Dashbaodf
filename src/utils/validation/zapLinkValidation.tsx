import * as Yup from "yup";

export interface ZapLinkFormValues {
  recipientName: string;
  email: string;
  mobile?: string;
  referenceId: string;
  password: string;
  documents: {
    name: string;
  }[];
}
export const zapLinkValidationSchema: Yup.ObjectSchema<ZapLinkFormValues> = Yup.object({
  recipientName: Yup.string()
    .required("Recipient name is required")
    .min(2, "Name should be at least 2 characters"),

  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  mobile: Yup.string()
    .matches(/^\d{10}$/, "Mobile number must be 10 digits")
    .notRequired(),

  referenceId: Yup.string().required("Reference ID is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

  documents: Yup.array()
    .of(
      Yup.object({
        name: Yup.string().required("Document name is required"),
      })
    )
    .min(1, "At least one document is required")
    .required(),
}) as Yup.ObjectSchema<ZapLinkFormValues>;
