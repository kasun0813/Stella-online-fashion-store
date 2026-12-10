import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";
import { LuImagePlus } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import mediaUpload from "../../../Utils/mediaUpload";

export default function ProductAddModal(props) {
    const close = props.close;
    const refresh = props.refresh;
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [productID, setProductID] = useState("");
    const [name, setName] = useState("");
    const [altName, setAltName] = useState("");
    const [brand, setBrand] = useState("");
    const [category, setCategory] = useState("");
    const [selectedAttributes, setSelectedAttributes] = useState({});
    const [price, setPrice] = useState("");
    const [labelledPrice, setLabelledPrice] = useState("");
    const [images, setImages] = useState("");
    const [variantSku, setVariantSku] = useState("");
    const [variantOptions, setVariantOptions] = useState("");
    const [variantStock, setVariantStock] = useState("");
    const [variantImageIndex, setVariantImageIndex] = useState("");
    const [variantsList, setVariantsList] = useState([]);
    const [description, setDescription] = useState("");

    useEffect(() => {
        axios
            .get(import.meta.env.VITE_API_URL + "/api/categories")
            .then((response) => {
                setCategories(Array.isArray(response.data) ? response.data : []);
            })
            .catch((error) => {
                console.error("Failed to fetch categories:", error);
            });
    }, []);

    const currentCategory = categories.find((cat) => cat._id === category);
    const categoryAttributes = Array.isArray(currentCategory?.attributes)
        ? currentCategory.attributes
        : [];

    function handleCategoryChange(e) {
        const nextCategory = e.target.value;
        setCategory(nextCategory);
        setSelectedAttributes({});
        setVariantOptions("");
        setVariantImageIndex("");
        setVariantsList([]);
    }

    function handleToggleAttributeValue(attrName, val) {
        setSelectedAttributes((prev) => {
            const updated = { ...prev };
            if (updated[attrName] === val) {
                delete updated[attrName];
            } else {
                updated[attrName] = val;
            }
            return updated;
        });
    }

    function handleAddVariant() {
        const trimmedSku = variantSku.trim();
        if (!trimmedSku) {
            toast.error("Please enter Variant SKU.");
            return;
        }

        if (variantStock === "" || Number(variantStock) < 0) {
            toast.error("Please enter valid Variant Stock.");
            return;
        }

        const missingAttr = categoryAttributes.find(
            (attr) => attr.name && !selectedAttributes[attr.name]
        );
        if (missingAttr) {
            toast.error(`Please select ${missingAttr.name}.`);
            return;
        }

        const optionsObj = {};
        categoryAttributes.forEach((attr) => {
            if (attr.name && selectedAttributes[attr.name]) {
                optionsObj[attr.name] = selectedAttributes[attr.name];
            }
        });

        if (variantOptions.trim()) {
            variantOptions.split(",").forEach((pair) => {
                const [k, v] = pair.split(":").map((s) => s?.trim());
                if (k && v) optionsObj[k] = v;
            });
        }

        const duplicateSku = variantsList.some(
            (v) => v.sku.toLowerCase() === trimmedSku.toLowerCase()
        );
        if (duplicateSku) {
            toast.error("Duplicate SKU within this product.");
            return;
        }

        const keys = Object.keys(optionsObj);
        const duplicateCombo =
            keys.length > 0 &&
            variantsList.some((v) => {
                const vKeys = Object.keys(v.options || {});
                return (
                    vKeys.length === keys.length &&
                    keys.every((k) => v.options?.[k] === optionsObj[k])
                );
            });
        if (duplicateCombo) {
            toast.error("Duplicate attribute combination within this product.");
            return;
        }

        setVariantsList((prev) => [
            ...prev,
            {
                sku: trimmedSku,
                options: optionsObj,
                stock: Number(variantStock),
                imageIndex: variantImageIndex === "" ? "" : Number(variantImageIndex),
            },
        ]);

        setSelectedAttributes({});
        setVariantSku("");
        setVariantOptions("");
        setVariantStock("");
        setVariantImageIndex("");
    }

    function handleRemoveVariant(index) {
        setVariantsList((prev) => prev.filter((_, i) => i !== index));
    }

    async function AddProduct(e) {
        e.preventDefault();

        const token = localStorage.getItem("token");
        if (token == null) {
            navigate("/login");
            return;
        }

        const fallbackOptionsObj = {};
        categoryAttributes.forEach((attr) => {
            if (attr.name && selectedAttributes[attr.name]) {
                fallbackOptionsObj[attr.name] = selectedAttributes[attr.name];
            }
        });
        if (variantOptions.trim()) {
            variantOptions.split(",").forEach((pair) => {
                const [k, v] = pair.split(":").map((s) => s?.trim());
                if (k && v) fallbackOptionsObj[k] = v;
            });
        }

        const finalVariants =
            variantsList.length > 0
                ? variantsList
                : variantSku.trim()
                  ? [
                        {
                            sku: variantSku.trim(),
                            options: fallbackOptionsObj,
                            stock: variantStock !== "" ? Number(variantStock) : 0,
                            imageIndex: variantImageIndex === "" ? "" : Number(variantImageIndex),
                        },
                    ]
                  : [];

        if (
            !productID.trim() ||
            !name.trim() ||
            !category.trim() ||
            !description.trim() ||
            price === "" ||
            labelledPrice === "" ||
            finalVariants.length === 0
        ) {
            toast.error("Please fill in all required fields and add at least one variant.");
            return;
        }

        let urls = [];

        if (images && typeof images !== "string" && images.length > 0) {
            const promises = [];
            for (let i = 0; i < images.length; i++) {
                promises[i] = mediaUpload(images[i]);
            }

            try {
                urls = await Promise.all(promises);
            } catch (err) {
                console.error("Image upload error:", err);
                toast.error("An error occured");
                return;
            }
        } else if (typeof images === "string" && images.trim() !== "") {
            urls = images
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean);
        }

        const alternativeNames = altName
            ? altName
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean)
            : [];

        const payload = {
            productID: productID.trim(),
            name: name.trim(),
            altName: alternativeNames,
            brand: brand.trim(),
            description: description.trim(),
            images: urls,
            price: Number(price),
            labelledPrice: Number(labelledPrice),
            category: category.trim(),
            variants: finalVariants.map((variant) => {
                const { imageIndex, ...variantData } = variant;
                return {
                    ...variantData,
                    ...(imageIndex !== "" && urls[imageIndex]
                        ? { image: urls[imageIndex] }
                        : {}),
                };
            }),
        };

        axios
            .post(import.meta.env.VITE_API_URL + "/api/products", payload, {
                headers: {
                    Authorization: "Bearer " + token,
                },
            })
            .then((response) => {
                console.log(response.data);
                close();
                toast.success("Product added successfully");
                refresh();
            })
            .catch((error) => {
                console.error(error);
                toast.error("Failed to add product");
            });
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 font-sans text-[var(--color-text)]">
            <div className="relative w-full max-w-[920px] max-h-[92vh] flex flex-col bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] overflow-hidden font-sans">
                <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--color-border)] shrink-0">
                    <h2 className="text-[18px] font-[var(--weight-bold)] text-[var(--color-text)]">
                        New product
                    </h2>
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close modal"
                        className="p-1.5 rounded-[var(--radius-sm)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-muted)] transition-colors cursor-pointer"
                    >
                        <FiX className="text-[18px]" />
                    </button>
                </div>

                <form onSubmit={AddProduct} className="flex flex-col min-h-0 flex-1">
                    <div className="px-6 py-4 space-y-3 overflow-y-auto">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Name <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Product ID <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={productID}
                                    onChange={(e) => setProductID(e.target.value)}
                                    placeholder="PRD-100"
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]/70 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Brand
                                </label>
                                <input
                                    type="text"
                                    value={brand}
                                    onChange={(e) => setBrand(e.target.value)}
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Category <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <select
                                    value={category}
                                    onChange={handleCategoryChange}
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors cursor-pointer"
                                >
                                    <option value="">Select category</option>
                                    {categories.map((cat) => (
                                        <option key={cat._id} value={cat._id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {categoryAttributes.length > 0 && (
                            <div className="p-3.5 rounded-[var(--radius-lg)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-2.5">
                                <div className="text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)]">
                                    Attributes
                                </div>
                                <div className="space-y-2.5">
                                    {categoryAttributes.map((attr, index) => {
                                        const activeVal = selectedAttributes[attr.name] || "";

                                        return (
                                            <div key={attr._id || index} className="space-y-1.5">
                                                <div className="text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)]">
                                                    {attr.name}
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {(attr.values || []).map((val, valIdx) => {
                                                        const isSelected = activeVal === val;
                                                        return (
                                                            <button
                                                                key={valIdx}
                                                                type="button"
                                                                onClick={() =>
                                                                    handleToggleAttributeValue(attr.name, val)
                                                                }
                                                                className={`px-3 py-1 rounded-[var(--radius-sm)] text-[13px] font-[var(--weight-medium)] border transition-colors cursor-pointer ${
                                                                    isSelected
                                                                        ? "bg-[var(--color-primary)] text-[var(--color-text-inverse)] border-[var(--color-primary)]"
                                                                        : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:bg-[var(--color-surface-muted)]"
                                                                }`}
                                                            >
                                                                {val}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Price <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="any"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Labelled Price <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    step="any"
                                    value={labelledPrice}
                                    onChange={(e) => setLabelledPrice(e.target.value)}
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Images <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <div className="flex items-center gap-2">
                                    <div className="w-[38px] h-[38px] rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-center overflow-hidden shrink-0">
                                        {images && images.length > 0 ? (
                                            <img
                                                src={
                                                    typeof images === "string"
                                                        ? images.split(",")[0].trim()
                                                        : URL.createObjectURL(images[0])
                                                }
                                                alt="Preview"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <LuImagePlus className="text-[17px] text-[var(--color-text-muted)]" />
                                        )}
                                    </div>

                                    <input
                                        type="text"
                                        value={
                                            typeof images === "string"
                                                ? images
                                                : Array.from(images || [])
                                                      .map((f) => f.name)
                                                      .join(", ")
                                        }
                                        onChange={(e) => setImages(e.target.value)}
                                        placeholder="https://... or upload"
                                        className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]/70 transition-colors"
                                    />

                                    <input
                                        id="add-product-images"
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={(e) => setImages(e.target.files)}
                                        className="hidden"
                                    />
                                    <label
                                        htmlFor="add-product-images"
                                        className="h-[38px] px-3 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] shrink-0 transition-colors cursor-pointer"
                                    >
                                        <LuImagePlus className="text-[15px]" />
                                        <span>Upload</span>
                                    </label>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Alternative Names
                                </label>
                                <input
                                    type="text"
                                    value={altName}
                                    onChange={(e) => setAltName(e.target.value)}
                                    placeholder="Comma separated names"
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]/70 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Variant SKU <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={variantSku}
                                    onChange={(e) => setVariantSku(e.target.value)}
                                    placeholder="SKU-001"
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]/70 transition-colors"
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Variant Image
                                </label>
                                <select
                                    value={variantImageIndex}
                                    onChange={(e) => setVariantImageIndex(e.target.value)}
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors cursor-pointer"
                                >
                                    <option value="">Use default product image</option>
                                    {(typeof images === "string"
                                        ? images.split(",").map((item) => item.trim()).filter(Boolean)
                                        : Array.from(images || []).map((file) => file.name)
                                    ).map((imageName, index) => (
                                        <option key={index} value={index}>
                                            {`Image ${index + 1}: ${imageName}`}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                    Variant Stock <span className="text-[var(--color-alert)]">*</span>
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    value={variantStock}
                                    onChange={(e) => setVariantStock(e.target.value)}
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors"
                                />
                            </div>

                            <div>
                                <button
                                    type="button"
                                    onClick={handleAddVariant}
                                    className="w-full h-[38px] px-4 rounded-[var(--radius-sm)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] transition-colors cursor-pointer"
                                >
                                    Add Variant
                                </button>
                            </div>
                        </div>

                        {variantsList.length > 0 && (
                            <div className="border border-[var(--color-border)] rounded-[var(--radius-sm)] overflow-hidden">
                                <table className="w-full border-collapse text-[13px]">
                                    <thead>
                                        <tr className="bg-[var(--color-surface-muted)] border-b border-[var(--color-border)] text-[12px] font-[var(--weight-semibold)] text-[var(--color-text-muted)]">
                                            <th className="px-3 py-2 text-left">Size</th>
                                            <th className="px-3 py-2 text-left">Color</th>
                                            <th className="px-3 py-2 text-left">SKU</th>
                                            <th className="px-3 py-2 text-center">Stock</th>
                                            <th className="px-3 py-2 text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[var(--color-border)]">
                                        {variantsList.map((v, idx) => (
                                            <tr key={idx}>
                                                <td className="px-3 py-2 text-[var(--color-text)]">
                                                    {v.options?.Size ?? "—"}
                                                </td>
                                                <td className="px-3 py-2 text-[var(--color-text)]">
                                                    {v.options?.Color ?? "—"}
                                                </td>
                                                <td className="px-3 py-2 text-[var(--color-text)]">
                                                    {v.sku}
                                                </td>
                                                <td className="px-3 py-2 text-center text-[var(--color-text)]">
                                                    {v.stock}
                                                </td>
                                                <td className="px-3 py-2 text-center">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveVariant(idx)}
                                                        className="text-[12px] font-[var(--weight-semibold)] text-[var(--color-alert)] hover:opacity-80 cursor-pointer"
                                                    >
                                                        Remove
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Description <span className="text-[var(--color-alert)]">*</span>
                            </label>
                            <textarea
                                rows={2}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] resize-none transition-colors"
                            />
                        </div>
                    </div>

                    <div className="px-6 py-3.5 flex items-center justify-end gap-3 border-t border-[var(--color-border)] bg-[var(--color-surface)] shrink-0">
                        <button
                            type="button"
                            onClick={close}
                            className="h-[38px] px-5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[14px] font-[var(--weight-semibold)] text-[var(--color-text)] transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="h-[38px] px-6 rounded-[var(--radius-sm)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] text-[14px] font-[var(--weight-semibold)] transition-colors cursor-pointer disabled:opacity-60"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}