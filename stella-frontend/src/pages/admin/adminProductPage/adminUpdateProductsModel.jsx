import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FiX } from "react-icons/fi";
import { LuImagePlus } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import mediaUpload from "../../../Utils/mediaUpload";

export default function ProductUpdateModal(props) {
    const close = props.close;
    const refresh = props.refresh;
    const product = props.product || {};
    const navigate = useNavigate();

    const firstVariant = product.variants?.[0] || {};
    const initialOptions =
        firstVariant.options instanceof Map
            ? Array.from(firstVariant.options.entries())
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(", ")
            : firstVariant.options && typeof firstVariant.options === "object"
              ? Object.entries(firstVariant.options)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join(", ")
              : "";
    const initialVariantImageIndex = Array.isArray(product.images) && firstVariant.image
        ? product.images.indexOf(firstVariant.image)
        : -1;

    const [categories, setCategories] = useState([]);
    const [productID, setProductID] = useState(product.productID || "");
    const [name, setName] = useState(product.name || "");
    const [altName, setAltName] = useState(
        Array.isArray(product.altName) ? product.altName.join(", ") : product.altName || ""
    );
    const [brand, setBrand] = useState(product.brand || "");
    const [category, setCategory] = useState(
        typeof product.category === "object" ? product.category?._id || "" : product.category || ""
    );
    const [price, setPrice] = useState(product.price ?? "");
    const [labelledPrice, setLabelledPrice] = useState(product.labelledPrice ?? "");
    const [images, setImages] = useState(
        Array.isArray(product.images) ? product.images.join(", ") : ""
    );
    const [variantSku, setVariantSku] = useState(firstVariant.sku || "");
    const [variantOptions, setVariantOptions] = useState(initialOptions);
    const [variantStock, setVariantStock] = useState(firstVariant.stock ?? "");
    const [variantImageIndex, setVariantImageIndex] = useState(
        initialVariantImageIndex >= 0 ? String(initialVariantImageIndex) : ""
    );
    const [description, setDescription] = useState(product.description || "");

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

    const imageChoices =
        typeof images === "string"
            ? images.split(",").map((item) => item.trim()).filter(Boolean)
            : Array.from(images || []).map((file) => file.name);

    async function UpdateProduct(e) {
        e.preventDefault();

        const token = localStorage.getItem("token");
        if (token == null) {
            navigate("/login");
            toast.error("Plz Login first");
            return;
        }

        if (
            !productID.trim() ||
            !name.trim() ||
            !category.trim() ||
            !description.trim() ||
            price === "" ||
            labelledPrice === "" ||
            !variantSku.trim()
        ) {
            toast.error("Please fill in all required fields.");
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

        const optionsObj = {};
        if (variantOptions.trim()) {
            variantOptions.split(",").forEach((pair) => {
                const [k, v] = pair.split(":").map((s) => s?.trim());
                if (k && v) optionsObj[k] = v;
            });
        }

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
            variants: [
                {
                    sku: variantSku.trim(),
                    options: optionsObj,
                    stock: variantStock !== "" ? Number(variantStock) : 0,
                    image:
                        variantImageIndex !== "" && urls[Number(variantImageIndex)]
                            ? urls[Number(variantImageIndex)]
                            : firstVariant.image || undefined,
                },
            ],
        };

        axios
            .put(
                import.meta.env.VITE_API_URL + "/api/products/" + productID.trim(),
                payload,
                {
                    headers: {
                        Authorization: "Bearer " + token,
                    },
                }
            )
            .then((response) => {
                console.log(response.data);
                close();
                toast.success("Product updated successfully");
                refresh();
            })
            .catch((error) => {
                console.error(error);
                toast.error("Failed to update product");
            });
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 font-sans text-[var(--color-text)]">
            <div className="relative w-full max-w-[920px] flex flex-col bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] overflow-hidden font-sans">
                <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--color-border)] shrink-0">
                    <h2 className="text-[18px] font-[var(--weight-bold)] text-[var(--color-text)]">
                        Edit {name || "product"}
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

                <form onSubmit={UpdateProduct} className="flex flex-col">
                    <div className="px-6 py-4 space-y-3">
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
                                    onChange={(e) => setCategory(e.target.value)}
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
                                        onChange={(e) => {
                                            setImages(e.target.value);
                                            setVariantImageIndex("");
                                        }}
                                        placeholder="https://... or upload"
                                        className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]/70 transition-colors"
                                    />

                                    <input
                                        id="update-product-images"
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        onChange={(e) => {
                                            setImages(e.target.files);
                                            setVariantImageIndex("");
                                        }}
                                        className="hidden"
                                    />
                                    <label
                                        htmlFor="update-product-images"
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

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Variant Image
                            </label>
                            <select
                                value={variantImageIndex}
                                onChange={(e) => setVariantImageIndex(e.target.value)}
                                className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] transition-colors cursor-pointer"
                            >
                                <option value="">Keep current image / use default</option>
                                {imageChoices.map((image, index) => (
                                    <option key={index} value={index}>
                                        Image {index + 1}: {typeof images === "string" ? image : image}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                                    Variant Options
                                </label>
                                <input
                                    type="text"
                                    value={variantOptions}
                                    onChange={(e) => setVariantOptions(e.target.value)}
                                    placeholder="color: Black, size: L"
                                    className="w-full h-[38px] px-3 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] focus:border-[var(--color-primary)] outline-none text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] placeholder:font-normal placeholder:text-[var(--color-text-muted)]/70 transition-colors"
                                />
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
                        </div>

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