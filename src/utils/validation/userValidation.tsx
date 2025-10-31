import * as Yup from "yup";
export interface UserFormValues {
  firstName: string;
  lastName: string;
  position: string;
  email: string;
  primaryPhone: string;
  dateOfBirth: Date | string;
  password?: string;
  role: string;
  isEditMode?: boolean;
}
export const userValidationSchema: Yup.ObjectSchema<UserFormValues> = Yup.object({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  position: Yup.string().required("Position is required"),

  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  primaryPhone: Yup.string()
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits")
    .required("Mobile number is required"),

  dateOfBirth: Yup.date()
    .max(new Date(), "Date of Birth cannot be in the future")
    .required("Date of Birth is required"),

  password: Yup.string().when("isEditMode", {
    is: false,
    then: (schema) => schema.required("Password is required"),
    otherwise: (schema) => schema.notRequired(),
  }),

  role: Yup.string().required("Role is required"),
}) as Yup.ObjectSchema<UserFormValues>;
