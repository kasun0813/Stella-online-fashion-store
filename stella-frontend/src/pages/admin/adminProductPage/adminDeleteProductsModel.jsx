import axios from "axios";
import toast from "react-hot-toast";
import { FiTrash2, FiX } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function ProductDeleteConfirm(props) {
    const productID = props.productID;
    const close = props.close;
    const refresh = props.refresh;
    const navigate = useNavigate()


    function DeleteProduct() {
        const token = localStorage.getItem("token");
        if(token == null){
            navigate("/login")
            return
        }
        axios
            .delete(import.meta.env.VITE_API_URL + "/api/products/" + productID, {
                headers: {
                    Authorization: "Bearer " + token,
                },
            })
            .then((response) => {
                console.log(response.data);
                close();
                toast.success("delete successful");
                refresh();
            })
            .catch((error) => {
                console.error(error);
                toast.error("Failed to delete product");
            });
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 font-sans text-[var(--color-text)]">
            <div className="relative w-full max-w-[440px] bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] overflow-hidden font-sans">
                {/* Top Header */}
                <div className="px-6 py-4 flex items-center justify-between border-b border-[var(--color-border)]">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-[var(--color-accent)] text-[var(--color-primary-hover)] flex items-center justify-center shrink-0">
                            <FiTrash2 className="text-[17px]" />
                        </div>
                        <h2 className="text-[18px] font-[var(--weight-bold)] text-[var(--color-text)]">
                            Delete Product
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close modal"
                        className="p-1.5 rounded-[var(--radius-sm)] text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-muted)] transition-colors cursor-pointer"
                    >
                        <FiX className="text-[18px]" />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="px-6 py-5 space-y-3">
                    <p className="text-[14px] font-[var(--weight-medium)] text-[var(--color-text)] leading-relaxed">
                        Are you sure you want to delete product{" "}
                        <span className="font-[var(--weight-semibold)] text-[var(--color-text)]">
                            {productID}
                        </span>
                        ?
                    </p>
                    <p className="text-[12px] text-[var(--color-text-muted)] leading-relaxed">
                        This action cannot be undone and will remove the product from your catalogue.
                    </p>
                </div>

                {/* Bottom Actions */}
                <div className="px-6 py-4 flex items-center justify-end gap-3 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
                    <button
                        type="button"
                        onClick={close}
                        className="h-[40px] px-5 rounded-[var(--radius-sm)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-muted)] border border-[var(--color-border)] text-[14px] font-[var(--weight-semibold)] text-[var(--color-text)] transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={DeleteProduct}
                        className="h-[40px] px-5 rounded-[var(--radius-sm)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] text-[14px] font-[var(--weight-semibold)] transition-colors cursor-pointer"
                    >
                        Yes, Delete
                    </button>
                </div>
            </div>
        </div>
    );
}