import z from "zod";

export interface AddressFormState {
  message: string | null;
  success: boolean;
  errors?: {
    street?: string[];
    city?: string[];
    state?: string[];
    zipCode?: string[];
    country?: string[];
    _form?: string[]; // For general form errors
  };
}

export const AddressSchema = z.object({
  street: z.string().min(1, "Street is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "ZipCode is required"),
  country: z.string().min(1, "Country is required"),
  isDefault: z.boolean(),
});
