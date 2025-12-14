//import useProduct from "../hooks/useUser";
import ProductForm from "./UserForm"; 
import ProductList from "./UserList";
import useProduct from "../hooks/useUser";

const GestorProductos = () => {
    const {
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
    } = useProduct();
    return (
        <div className="container mx-auto max-w-7xl">
            <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-10 tracking-tight">
                Gestión de Productos
            </h1>

            <ProductForm
                formData={formData}
                setFormData={setFormData}
                handleInputChange={handleInputChange}
                handleSubmit={hanldleSubmit}
                productToEdit={productToEdit}
                setProductToEdit={setProductToEdit}
                loading={loading}
            />

            <ProductList
                products={products}
                handleEdit={handleEdit}
                handleDelete={handleDelete}
                loading={loading} 
            />
        </div>
    );
}

export default GestorProductos;