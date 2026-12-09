
import mongoose from "mongoose";

const variantSchema = new mongoose.Schema({
    sku: {
        type: String,
        required: true,
        trim: true
    },
    options: {
        type: Map,
        of: String,
        required: true
    },
    image: {
        type: String,
        trim: true
    },
    stock: {
        type: Number,
        required: true,
        default: 0,
        min: 0,
        validate: {
            validator: Number.isInteger,
            message: "Stock must be a whole number"
        }
    }
});

const productSchema = new mongoose.Schema(
    {
        productID: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        name: {
            type: String,
            required: true,
            trim: true
        },
        altName: {
            type: [String],
            default: [],
            set: (values) => values.map(v => v.trim())
        },
        brand: {
            type: String,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        images: {
            type: [{
                type: String,
                trim: true
            }],
            required: true,
            validate: {
                validator: v => v.length > 0,
                message: "Add at least one image"
            }
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        labelledPrice: {
            type: Number,
            required: true,
            min: 0,
            validate: {
                validator: function(value) {
                    return value >= this.price;
                },
                message: "Labelled price cannot be less than price"
            }
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },
        variants: {
            type: [variantSchema],
            required: true,
            validate: {
                validator: v => v.length > 0,
                message: "Add at least one variant"
            }
        }
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

productSchema.virtual("discount").get(function () {
    if (
        this.labelledPrice == null ||
        this.price == null ||
        this.labelledPrice <= 0 ||
        this.price >= this.labelledPrice
    ) {
        return 0;
    }

    return Math.round(
        (1 - this.price / this.labelledPrice) * 100
    );
});

productSchema.virtual("totalStock").get(function () {
    return (this.variants ?? []).reduce(
        (sum, v) => sum + v.stock,
        0
    );
});

const Product = mongoose.model("Product", productSchema);

export default Product;
