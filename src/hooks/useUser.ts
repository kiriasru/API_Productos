import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import type { FormData } from "../types/FormData";
import type { ProductApi } from "../types/UserApi";

const useProduct = () => {
    const [products, setProducts] = useState<ProductApi[]>([]);
    const [productToEdit, setProductToEdit] = useState<ProductApi | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const [formData, setFormData] = useState<FormData>({
        title: '',
        price: '',
        description: '',
        categoryId: 1,
    });

    const API_URL = 'https://api.escuelajs.co/api/v1/products';

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const response = await axios.get<ProductApi[]>(API_URL);
            setProducts(response.data);
        } catch (err) {
            errorAlert('No se pudo cargar los productos. Por favor, intente de nuevo más tarde.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const successAlert = (mensaje: string) => {
        Swal.fire({
            title: mensaje,
            icon: 'success'
        });
    };

    const errorAlert = (mensaje: string) => {
        Swal.fire({
            title: mensaje,
            icon: 'error'
        });
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const hanldleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (productToEdit) {
                await axios.put(`${API_URL}/${productToEdit.id}`, {
                    title: formData.title,
                    price: Number(formData.price),
                    description: formData.description,
                });
                successAlert('Producto actualizado correctamente.');
            } else {
                await axios.post(API_URL, {
                    title: formData.title,
                    price: Number(formData.price),
                    description: formData.description,
                    images: ["https://placehold.co/600x400"],
                    categoryId: formData.categoryId || 1,
                });
                successAlert('Producto creado correctamente.');
            }

            setFormData({
                title: '',
                price: '',
                description: '',
                categoryId: 1,
            });
            setProductToEdit(null);
            await fetchProducts();
        } catch (error) {
            errorAlert('Error al guardar el producto. Verifique los datos.');
            console.error(error);
        }
    };

    const handleEdit = (product: ProductApi) => {
        setProductToEdit(product);
        setFormData({
            title: product.title,
            price: String(product.price),
            description: product.description,
        });
    };

    const handleDelete = async (id: number) => {
        setLoading(true);
        try {
            const result = await Swal.fire({
                title: '¿Estás seguro?',
                text: '¡No hay vuelta atrás!',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Sí, eliminar',
                cancelButtonText: 'Cancelar'
            });

            if(result.isConfirmed) {
                await axios.delete(`${API_URL}/${id}`);
                await fetchProducts();
                successAlert('Producto eliminado correctamente');
            }
        } catch (error) {
            errorAlert('Error al eliminar un producto');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return {
        products,
        productToEdit,
        setProductToEdit,
        loading,
        formData,
        setFormData,
        handleInputChange,
        hanldleSubmit,
        handleDelete,
        handleEdit,
    };
}

export default useProduct;