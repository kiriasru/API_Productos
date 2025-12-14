import { type ChangeEvent, type FormEvent, type Dispatch, type SetStateAction } from "react";
import type { FormData } from "../types/FormData";

export interface ProductFormProps {
    formData: FormData;
    setFormData: Dispatch<SetStateAction<FormData>>;
    handleInputChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleSubmit: (e: FormEvent<HTMLFormElement>) => void;
    productToEdit: any; 
    setProductToEdit: Dispatch<SetStateAction<any>>;
    loading: boolean;
}