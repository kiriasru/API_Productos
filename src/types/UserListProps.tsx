import type { Product } from "./User";

export interface ProductListProps {
    products: Product[];
    handleEdit: (product: Product) => void;
    handleDelete: (id: number) => void;
    loading: boolean;
}