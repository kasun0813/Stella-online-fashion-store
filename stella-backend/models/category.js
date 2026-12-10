
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        attributes: [
            {
                name: {
                    type: String,
                    required: true,
                    trim: true
                },

                values: {
                    type: [String],
                    default: []
                }
            }
        ]
    },
    { timestamps: true }
);

categorySchema.index(
    { name: 1 },
    { unique: true }
);

const Category = mongoose.model("Category", categorySchema);

export default Category;
