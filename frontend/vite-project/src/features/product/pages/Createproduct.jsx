
import { useState } from "react";
import { useproduct } from "../hook/useproduct.js";
import { useNavigate } from "react-router-dom";


function CreateProduct() {
    const { handlecreateproduct } = useproduct();
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priceAmount: "",
        priceCurrency: "INR",
    });

    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const selectedFiles = Array.from(e.target.files);

        const remainingSlots = 7 - images.length;
        const filesToAdd = selectedFiles.slice(0, remainingSlots);

        const newImages = filesToAdd.map((file) => ({
            file,
            preview: URL.createObjectURL(file),
        }));

        setImages((prev) => [...prev, ...newImages]);

        e.target.value = "";
    };

    const handleRemoveImage = (index) => {
        URL.revokeObjectURL(images[index].preview);

        setImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            const productData = new FormData();

            productData.append("title", formData.title);
            productData.append("description", formData.description);
            productData.append("priceAmount", formData.priceAmount);
            productData.append("priceCurrency", formData.priceCurrency);

            images.forEach((image) => {
                productData.append("images", image.file);
            });

            const data = await handlecreateproduct(productData);

            console.log(data);

            if (data) {
                navigate("/");
            }
        } catch (err) {
            console.error("Create product failed:", err);
            const msg =
                err.response?.data?.message ||
                (err.response?.data?.error && err.response.data.error[0]?.msg) ||
                err.message ||
                "Failed to create product";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="min-h-screen bg-[#82786A] px-4 py-10 sm:px-6">
            <div className="mx-auto max-w-3xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-semibold tracking-tight text-stone-800">
                        Create Product
                    </h1>

                    <p className="mt-2 text-sm font-medium text-stone-800">
                        Add your product details and upload images.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 rounded-2xl border border-amber-200 bg-white p-6 sm:p-8"
                >
                    {error && (
                        <div className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-700 border border-red-200">
                            {error}
                        </div>
                    )}

                    <div>
                        <label
                            htmlFor="title"
                            className="mb-2 block text-sm font-medium text-stone-700"
                        >
                            Product Title
                        </label>

                        <input
                            id="title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter product title"
                            required
                            className="w-full rounded-lg border border-amber-200 px-4 py-3 text-sm text-black placeholder:text-gray-500 outline-none transition focus:border-amber-500"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-stone-700"
                        >
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your product"
                            rows="4"
                            required
                            className="w-full resize-none rounded-lg border border-amber-200 px-4 py-3 text-sm text-black placeholder:text-gray-500 outline-none transition focus:border-amber-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="priceAmount"
                                className="mb-2 block text-sm font-medium text-stone-700"
                            >
                                Price
                            </label>

                            <input
                                id="priceAmount"
                                type="number"
                                name="priceAmount"
                                value={formData.priceAmount}
                                onChange={handleChange}
                                placeholder="Enter price"
                                min="0"
                                step="0.01"
                                required
                                className="w-full rounded-lg border border-amber-200 px-4 py-3 text-sm text-black placeholder:text-gray-500 outline-none transition focus:border-amber-500"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="priceCurrency"
                                className="mb-2 block text-sm font-medium text-stone-700"
                            >
                                Currency
                            </label>

                            <select
                                id="priceCurrency"
                                name="priceCurrency"
                                value={formData.priceCurrency}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-amber-200 bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-amber-500"
                            >
                                <option value="INR">INR (₹)</option>
                                <option value="USD">USD ($)</option>
                                <option value="EUR">EUR (€)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <div className="mb-3 flex items-center justify-between">
                            <label className="block text-sm font-medium text-stone-700">
                                Product Images
                            </label>

                            <span className="text-xs text-stone-500">
                                {images.length}/7 images
                            </span>
                        </div>

                        <label
                            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-300 px-6 py-8 text-center transition hover:border-amber-500 ${
                                images.length >= 7
                                    ? "cursor-not-allowed opacity-50"
                                    : ""
                            }`}
                        >
                            <svg
                                className="mb-3 h-8 w-8 text-amber-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="1.5"
                                    d="M12 16V4m0 0L8 8m4-4 4 4M4 16v4h16v-4"
                                />
                            </svg>

                            <span className="text-sm font-medium text-stone-700">
                                Click to upload images
                            </span>

                            <span className="mt-1 text-xs text-stone-500">
                                PNG, JPG or WEBP · Maximum 7 images
                            </span>

                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                disabled={images.length >= 7}
                                onChange={handleImageChange}
                                className="hidden"
                            />
                        </label>

                        {images.length > 0 && (
                            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                                {images.map((image, index) => (
                                    <div
                                        key={image.preview}
                                        className="relative overflow-hidden rounded-lg border border-amber-200"
                                    >
                                        <img
                                            src={image.preview}
                                            alt={`Product ${index + 1}`}
                                            className="h-28 w-full object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleRemoveImage(index)
                                            }
                                            className="absolute right-2 top-2 rounded-full bg-white px-2 py-1 text-xs font-medium text-amber-700 shadow hover:bg-amber-50"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex justify-end border-t border-amber-100 pt-5">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-amber-500 px-6 py-3 text-sm font-medium text-white transition hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto"
                        >
                            {loading ? "Creating Product..." : "Create Product"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateProduct;
