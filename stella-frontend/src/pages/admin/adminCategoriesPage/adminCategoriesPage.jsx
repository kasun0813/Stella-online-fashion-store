import axios from "axios";
import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2, FiPlus, FiSearch } from "react-icons/fi";
import { LuEye } from "react-icons/lu";
import Loader from "../../../components/Loader";
import CategoryDeleteConfirm from "./adminDeleteCategories";
import CategoryAddModal from "./adminAddCategoriesModel";
import CategoryUpdateModal from "./adminUpdateCategories";
import CategoryViewModal from "./adminViewCategories";


export default function AdminCategoryPage() {
    const [categories, setCategories] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] = useState(false);
    const [categoryToDelete, setCategoryToDelete] = useState(null);
    const [isAddModalVisible, setIsAddModalVisible] = useState(false);
    const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);
    const [categoryToUpdate, setCategoryToUpdate] = useState(null);
    const [isViewModalVisible, setIsViewModalVisible] = useState(false);
    const [categoryToView, setCategoryToView] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (isLoading)
            axios
                .get(import.meta.env.VITE_API_URL + "/api/categories")
                .then((response) => {
                    console.log(response.data);
                    setCategories(response.data);
                    setIsLoading(false);
                });
    }, [isLoading]);

    return (
        <div className="w-full min-h-full p-6 bg-[#f2f6fc] font-sans text-[14px] text-[var(--color-text)]">
            {isDeleteConfirmVisible && (
                <CategoryDeleteConfirm
                    categoryID={categoryToDelete}
                    refresh={() => setIsLoading(true)}
                    close={() => {
                        setIsDeleteConfirmVisible(false);
                    }}
                />
            )}
            {isAddModalVisible && (
                <CategoryAddModal
                    refresh={() => setIsLoading(true)}
                    close={() => {
                        setIsAddModalVisible(false);
                    }}
                />
            )}
            {isUpdateModalVisible && (
                <CategoryUpdateModal
                    category={categoryToUpdate}
                    refresh={() => setIsLoading(true)}
                    close={() => {
                        setIsUpdateModalVisible(false);
                        setCategoryToUpdate(null);
                    }}
                />
            )}
            {isViewModalVisible && (
                <CategoryViewModal
                    category={categoryToView}
                    close={() => {
                        setIsViewModalVisible(false);
                        setCategoryToView(null);
                    }}
                />
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <p className="text-[12px] font-[var(--weight-semibold)] uppercase tracking-[0.12em] text-[var(--color-primary)]">
                        CATALOGUE
                    </p>
                    <h1 className="text-[26px] font-[var(--weight-bold)] tracking-tight text-[var(--color-text)] leading-tight mt-0.5">
                        Categories
                    </h1>
                    <p className="text-[14px] font-[var(--weight-medium)] text-[var(--color-text-muted)] mt-1">
                        Organize product categories and category attributes.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setIsAddModalVisible(true)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[var(--radius-lg)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] text-[14px] font-[var(--weight-semibold)] transition-colors cursor-pointer shrink-0"
                >
                    <FiPlus className="text-[17px]" />
                    <span>Add category</span>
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
                            placeholder="Search name or attribute"
                            className="w-full bg-transparent outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]"
                        />
                    </div>

                    <span className="text-[13px] font-[var(--weight-medium)] text-[var(--color-text-muted)]">
                        {categories.length} of {categories.length}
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
                                        NAME
                                    </th>
                                    <th className="px-5 py-3 text-left align-middle">
                                        ATTRIBUTES
                                    </th>
                                    <th className="px-5 py-3 text-center align-middle">
                                        ACTIONS
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)] text-[14px] font-[var(--weight-medium)]">
                                {categories.map((item) => {
                                    const attrText = Array.isArray(item.attributes) && item.attributes.length > 0
                                        ? item.attributes
                                              .map((a) =>
                                                  `${a.name}${Array.isArray(a.values) && a.values.length > 0 ? ` (${a.values.join(", ")})` : ""}`
                                              )
                                              .join(" | ")
                                        : "—";

                                    return (
                                        <tr
                                            key={item._id}
                                            className="hover:bg-[#f2f6fc]/60 transition-colors"
                                        >
                                            <td className="px-5 py-3.5 text-left align-middle font-[var(--weight-semibold)] text-[var(--color-text)] whitespace-nowrap">
                                                {item.name}
                                            </td>
                                            <td className="px-5 py-3.5 text-left align-middle text-[var(--color-text-muted)] max-w-md truncate">
                                                {attrText}
                                            </td>
                                            <td className="px-5 py-3.5 text-center align-middle whitespace-nowrap">
                                                <div className="flex flex-row gap-[20px] justify-center items-center text-[var(--color-text-muted)]">
                                                    <LuEye
                                                        className="text-[17px] hover:text-[var(--color-text)] transition-colors cursor-pointer"
                                                        onClick={() => {
                                                            setCategoryToView(item);
                                                            setIsViewModalVisible(true);
                                                        }}
                                                    />
                                                    <FiEdit2
                                                        className="text-[16px] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
                                                        onClick={() => {
                                                            setCategoryToUpdate(item);
                                                            setIsUpdateModalVisible(true);
                                                        }}
                                                    />
                                                    <FiTrash2
                                                        className="text-[16px] hover:text-[var(--color-primary)] transition-colors cursor-pointer"
                                                        onClick={() => {
                                                            setCategoryToDelete(item._id);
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