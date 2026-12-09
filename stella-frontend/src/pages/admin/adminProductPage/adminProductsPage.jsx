import axios from "axios";
import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2, FiPlus, FiSearch } from "react-icons/fi";
import { LuEye } from "react-icons/lu";
import Loader from "../../../components/Loader";
import ProductDeleteConfirm from "./adminDeleteProductsModel";
import ProductAddModal from "./adminAddProductsModel";
import ProductUpdateModal from "./adminUpdateProductsModel";
import ProductViewModal from "./adminViewProducts";

export default function AdminProductPage() {
    const [product, setProduct] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
    const [productToUpdate, setProductToUpdate] = useState(null);
    const [isViewModalVisible, setIsViewModalVisible] = useState(false);
    const [productToView, setProductToView] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!isLoading) return;

        axios
            .get(import.meta.env.VITE_API_URL + "/api/products")
            .then((response) => {
                setProduct(Array.isArray(response.data) ? response.data : []);
            })
            .catch((error) => {
                console.error("Failed to load products:", error);
                setProduct([]);
            })
            .finally(() => setIsLoading(false));
    }, [isLoading]);

    const filteredProducts = product.filter((item) => {
        const categoryName = typeof item.category === "object"
            ? item.category?.name || ""
            : item.category || "";
        const query = searchTerm.trim().toLowerCase();
        return !query || [item.name, item.productID, categoryName, item.brand]
            .some((value) => String(value || "").toLowerCase().includes(query));
    });

    return (
        <div className="w-full min-h-full p-6 bg-[#f2f6fc] font-sans text-[14px] text-[var(--color-text)]">
            {isDeleteConfirmVisible && (
                <ProductDeleteConfirm
                    productID={productToDelete}
                    refresh={() => setIsLoading(true)}
                    close={() => {
                        setIsDeleteConfirmVisible(false);
                    }}
                />
            )}
            {isAddModalVisible && (
                <ProductAddModal
                    refresh={() => setIsLoading(true)}
                    close={() => {
                        setIsAddModalVisible(false);
                    }}
                />
            )}
            {isUpdateModalVisible && (
                <ProductUpdateModal
                    product={productToUpdate}
                    refresh={() => setIsLoading(true)}
                    close={() => {
                        setIsUpdateModalVisible(false);
                        setProductToUpdate(null);
                    }}
                />
            )}
            {isViewModalVisible && (
                <ProductViewModal
                    product={productToView}
                    close={() => {
                        setIsViewModalVisible(false);
                        setProductToView(null);
                    }}
                />
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <p className="text-[12px] font-[var(--weight-semibold)] uppercase tracking-[0.12em] text-[var(--color-primary)]">
                        CATALOGUE
                    </p>
                    <h1 className="text-[26px] font-[var(--weight-bold)] tracking-tight text-[var(--color-text)] leading-tight mt-0.5">
                        Products
                    </h1>
                    <p className="text-[14px] font-[var(--weight-medium)] text-[var(--color-text-muted)] mt-1">
                        Manage your store product catalogue, pricing, stock levels, and warranty details.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setIsAddModalVisible(true)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-lg)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] text-[14px] font-[var(--weight-semibold)] transition-colors cursor-pointer shrink-0"
                >
                    <FiPlus className="text-[17px]" />
                    <span>Add product</span>
                </button>
            </div>

            <div className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[var(--color-border)]">
                    <div className="w-full sm:max-w-xs flex items-center gap-2.5 px-3.5 py-2 rounded-[var(--radius-lg)] bg-[#f2f6fc] border border-[var(--color-border)]">
                        <FiSearch className="text-[16px] text-[var(--color-text-muted)] shrink-0" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search name, ID or category"
                            className="w-full bg-transparent outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]"
                        />
                    </div>

                    <span className="text-[13px] font-[var(--weight-medium)] text-[var(--color-text-muted)]">
                        {filteredProducts.length} of {product.length}
                    </span>
                </div>

                <div className="overflow-x-auto">
                    {isLoading ? (
                        <Loader />
                    ) : (
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-[#f2f6fc]/80 border-b border-[var(--color-border)] text-[12px] font-[var(--weight-semibold)] uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                                    <th className="px-5 py-3 text-left align-middle">
                                        PRODUCT
                                    </th>
                                    <th className="px-5 py-3 text-left align-middle">
                                        CATEGORY
                                    </th>
                                    <th className="px-5 py-3 text-center align-middle">
                                        PRODUCT PRICE
                                    </th>
                                    <th className="px-5 py-3 text-center align-middle">
                                        LABELLED PRICE
                                    </th>
                                    <th className="px-5 py-3 text-center align-middle">
                                        DISCOUNT
                                    </th>
                                    <th className="px-5 py-3 text-center align-middle">
                                        STOCK
                                    </th>
                                    <th className="px-5 py-3 text-center align-middle">
                                        ACTIONS
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)] text-[14px] font-[var(--weight-medium)]">
                                {filteredProducts.map((item) => {
                                    const discount =
                                        item.discount ??
                                        (item.labelledPrice && item.price < item.labelledPrice
                                            ? Math.round((1 - item.price / item.labelledPrice) * 100)
                                            : 0);
                                    const totalStock = Array.isArray(item.variants)
                                        ? item.variants.reduce((sum, v) => sum + (Number(v.stock) || 0), 0)
                                        : 0;

                                    return (
                                        <tr
                                            key={item.productID}
                                            className="hover:bg-[#f2f6fc]/60 transition-colors"
                                        >
                                            <td className="px-5 py-3.5 text-left align-middle">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={item.images?.[0]}
                                                        alt={item.name}
                                                        className="w-10 h-10 rounded-[var(--radius-lg)] object-cover border border-[var(--color-border)] bg-[#f2f6fc] shrink-0"
                                                    />
                                                    <div className="flex flex-col leading-snug">
                                                        <span className="font-[var(--weight-semibold)] text-[14px] text-[var(--color-text)]">
                                                            {item.name}
                                                        </span>
                                                        <span className="text-[12px] font-[var(--weight-medium)] text-[var(--color-text-muted)]">
                                                            {item.productID}
                                                            {item.brand ? ` · ${item.brand}` : ""}
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3.5 text-left align-middle text-[var(--color-text)] whitespace-nowrap">
                                                {typeof item.category === "object"
                                                    ? item.category?.name
                                                    : item.category}
                                            </td>
                                            <td className="px-5 py-3.5 text-center align-middle font-[var(--weight-semibold)] text-[var(--color-text)] whitespace-nowrap">
                                                {item.price}
                                            </td>
                                            <td className="px-5 py-3.5 text-center align-middle text-[var(--color-text)] whitespace-nowrap">
                                                {item.labelledPrice}
                                            </td>
                                            <td className="px-5 py-3.5 text-center align-middle text-[var(--color-text-muted)] whitespace-nowrap">
                                                {discount}%
                                            </td>
                                            <td className="px-5 py-3.5 text-center align-middle whitespace-nowrap">
                                                <span className="inline-flex items-center justify-center min-w-[36px] px-2.5 py-0.5 rounded-full text-[12px] font-[var(--weight-semibold)] bg-[#f2f6fc] text-[var(--color-text-muted)] border border-[var(--color-border)]">
                                                    {totalStock}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-center align-middle whitespace-nowrap">
                                                <div className="flex flex-row gap-[20px] justify-center items-center text-[var(--color-text-muted)]">
                                                    <LuEye
                                                        className="text-[17px] hover:text-[var(--color-text)] transition-colors cursor-pointer"
                                                        onClick={() => {
                                                            setProductToView(item);
                                                            setIsViewModalVisible(true);
                                                        }}
                                                    />
                                                    <FiEdit2
                                                        className="text-[16px] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
                                                        onClick={() => {
                                                            setProductToUpdate(item);
                                                            setIsUpdateModalVisible(true);
                                                        }}
                                                    />
                                                    <FiTrash2
                                                        className="text-[16px] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
                                                        onClick={() => {
                                                            setProductToDelete(item.productID);
                                                            setIsDeleteConfirmVisible(true);
                                                        }}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}