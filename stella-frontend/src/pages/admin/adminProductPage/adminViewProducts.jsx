import { FiX } from "react-icons/fi";
import { LuImagePlus } from "react-icons/lu";

export default function ProductViewModal(props) {
    const close = props.close;
    const product = props.product || {};

    const imageList = Array.isArray(product.images) ? product.images : [];
    const altNameText = Array.isArray(product.altName) ? product.altName.join(", ") : product.altName || "—";
    const categoryText =
        typeof product.category === "object"
            ? product.category?.name || product.category?._id || "—"
            : product.category || "—";
    const discount =
        product.discount ??
        (product.labelledPrice && product.price < product.labelledPrice
            ? Math.round((1 - product.price / product.labelledPrice) * 100)
            : 0);
    // Stock is stored on each variant. Always calculate the total from variants
    // so this modal reflects the same stock values used by Inventory.
    const totalStock = Array.isArray(product.variants)
        ? product.variants.reduce((sum, v) => sum + (Number(v.stock) || 0), 0)
        : 0;
    const variantsText = Array.isArray(product.variants)
        ? product.variants
              .map((v) => {
                  const opts =
                      v.options instanceof Map
                          ? Array.from(v.options.entries())
                                .map(([k, val]) => `${k}: ${val}`)
                                .join(", ")
                          : v.options && typeof v.options === "object"
                            ? Object.entries(v.options)
                                  .map(([k, val]) => `${k}: ${val}`)
                                  .join(", ")
                            : "";
                  return `${v.sku}${opts ? ` (${opts})` : ""} - Stock: ${v.stock}`;
              })
              .join(" | ")
        : "—";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 font-sans text-[var(--color-text)]">
            <div className="relative w-full max-w-[920px] flex flex-col bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] overflow-hidden font-sans">
                <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--color-border)] shrink-0">
                    <h2 className="text-[18px] font-[var(--weight-bold)] text-[var(--color-text)]">
                        {product.name || "Product details"}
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

                <div className="px-6 py-4 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Name
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)]">
                                {product.name || "—"}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Product ID
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)]">
                                {product.productID || "—"}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Brand
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)]">
                                {product.brand || "—"}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Category
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)]">
                                {categoryText}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Price
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-semibold)] text-[var(--color-text)]">
                                {product.price ?? "—"}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Labelled Price
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)]">
                                {product.labelledPrice ?? "—"}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Discount
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)]">
                                {discount}%
                            </div>
                        </div>

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Total Stock
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)]">
                                {totalStock}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Images
                            </label>
                            <div className="flex items-center gap-2">
                                <div className="w-[38px] h-[38px] rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] border border-[var(--color-border)] flex items-center justify-center overflow-hidden shrink-0">
                                    {imageList[0] ? (
                                        <img
                                            src={imageList[0]}
                                            alt={product.name || "Product"}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <LuImagePlus className="text-[17px] text-[var(--color-text-muted)]" />
                                    )}
                                </div>

                                <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] truncate">
                                    {imageList.length > 0 ? imageList.join(", ") : "—"}
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                                Alternative Names
                            </label>
                            <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] truncate">
                                {altNameText}
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                            Variants
                        </label>
                        <div className="w-full h-[38px] px-3 flex items-center rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] truncate">
                            {variantsText}
                        </div>
                    </div>

                    <div>
                        <label className="block text-[13px] font-[var(--weight-semibold)] text-[var(--color-text)] mb-1">
                            Description
                        </label>
                        <div className="w-full min-h-[60px] px-3 py-2 rounded-[var(--radius-sm)] bg-[var(--color-surface)] border border-[var(--color-border)] text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] whitespace-pre-line">
                            {product.description || "—"}
                        </div>
                    </div>
                </div>

                <div className="px-6 py-3.5 flex items-center justify-end gap-3 border-t border-[var(--color-border)] bg-[var(--color-surface)] shrink-0">
                    <button
                        type="button"
                        onClick={close}
                        className="h-[38px] px-5 rounded-[var(--radius-sm)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] text-[14px] font-[var(--weight-semibold)] transition-colors cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}