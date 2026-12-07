import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useproduct } from '../hook/useproduct';

const DEFAULT_IMAGES = [
    {
        url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
        alt: 'Model with hat in nature',
    },
    {
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
        alt: 'European classic architecture',
    },
    {
        url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80',
        alt: 'Aesthetic lifestyle portrait',
    },
    {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
        alt: 'Scenic coastal landscape',
    },
    {
        url: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1200&q=80',
        alt: 'Cherry blossom tree',
    },
    {
        url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
        alt: 'Linen texture',
    },
];

const INITIAL_FORM = {
    amount: '',
    currency: 'INR',
    stock: '0',
    images: [],
    attributes: [{ key: '', value: '' }],
};

// Always work with `varient` as an object keyed by variant id.
// If the API sends an array, it is converted to an object here.
const toVariantObject = (raw) => {
    if (!raw) return {};

    if (Array.isArray(raw)) {
        return raw.reduce((acc, variant, index) => {
            const key = variant?._id || `variant_${index + 1}`;
            acc[key] = variant;
            return acc;
        }, {});
    }

    if (typeof raw === 'object') return raw;

    return {};
};

function Sellerproduct() {
    const { productId } = useParams();
    const navigate = useNavigate();
    const { handleproductbyId, handleAddproductvarient } = useproduct();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedImage, setSelectedImage] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [stockInputs, setStockInputs] = useState({});
    const [form, setForm] = useState(INITIAL_FORM);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [formError, setFormError] = useState('');
    const [saving, setSaving] = useState(false);

    // Keeps every temporary preview URL so they are released only on unmount.
    const previewUrlsRef = useRef([]);

    // Fetch product details
    useEffect(() => {
        let active = true;

        async function fetchProduct() {
            try {
                setLoading(true);
                setError('');

                const response = await handleproductbyId(productId);
                const data = response?.data ?? response;
                const result =
                    data?.product ?? data?.data?.product ?? data;

                if (!result?._id) {
                    throw new Error('Product not found');
                }

                if (active) {
                    const normalized = {
                        ...result,
                        varient: toVariantObject(result.varient),
                    };

                    setProduct(normalized);
                    console.log('Product details:', normalized);
                }
            } catch (err) {
                if (active) {
                    setError(
                        err?.response?.data?.message ||
                        err.message ||
                        'Unable to load product'
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        if (productId) {
            fetchProduct();
        } else {
            setError('Product ID is missing');
            setLoading(false);
        }

        return () => {
            active = false;
        };
    }, [productId]);

    // Release temporary preview URLs only when this component unmounts
    useEffect(() => {
        return () => {
            previewUrlsRef.current.forEach((url) => {
                if (url.startsWith('blob:')) {
                    URL.revokeObjectURL(url);
                }
            });
        };
    }, []);

    const images =
        product?.images?.length > 0
            ? product.images.map((img) =>
                  typeof img === 'string'
                      ? { url: img, alt: product?.title || 'Product' }
                      : img
              )
            : DEFAULT_IMAGES;

    const activeIndex =
        selectedImage >= 0 && selectedImage < images.length
            ? selectedImage
            : 0;

    const activeImage = images[activeIndex];

    const displayTitle = product?.title || 'Product';
    const displayDescription = product?.description || '';

    const displayPrice = product?.price
        ? typeof product.price === 'object'
            ? `${product.price.amount ?? 0} ${product.price.currency || 'INR'}`
            : `${product.price} INR`
        : 'Price unavailable';

    // `varient` is an object: { [variantId]: { images, stock, attribute, price } }
    const variantEntries = Object.entries(product?.varient ?? {});

    const totalStock = variantEntries.reduce(
        (total, [, variant]) => total + (Number(variant?.stock) || 0),
        0
    );

    const updateForm = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    // Attribute handlers
    const updateAttribute = (index, field, value) => {
        setForm((prev) => ({
            ...prev,
            attributes: prev.attributes.map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            ),
        }));
    };

    const addAttribute = () => {
        setForm((prev) => ({
            ...prev,
            attributes: [
                ...prev.attributes,
                { key: '', value: '' },
            ],
        }));
    };

    const removeAttribute = (index) => {
        setForm((prev) => ({
            ...prev,
            attributes: prev.attributes.filter(
                (_, i) => i !== index
            ),
        }));
    };

    // Select image files from the seller's computer
    const handleImageFiles = (e) => {
        const selectedFiles = Array.from(e.target.files || []);
        const remainingSlots = 7 - form.images.length;

        const validFiles = selectedFiles.filter((file) =>
            file.type.startsWith('image/')
        );

        const filesToAdd = validFiles.slice(
            0,
            Math.max(remainingSlots, 0)
        );

        if (validFiles.length !== selectedFiles.length) {
            setFormError('Please select valid image files only.');
        } else if (filesToAdd.length < validFiles.length) {
            setFormError('You can upload a maximum of 7 images.');
        } else {
            setFormError('');
        }

        if (filesToAdd.length > 0) {
            const newPreviews = filesToAdd.map((file) =>
                URL.createObjectURL(file)
            );

            previewUrlsRef.current.push(...newPreviews);

            setForm((prev) => ({
                ...prev,
                images: [...prev.images, ...filesToAdd],
            }));

            setImagePreviews((prev) => [
                ...prev,
                ...newPreviews,
            ]);
        }

        // Allow selecting the same file again later
        e.target.value = '';
    };

    const removeImage = (index) => {
        const previewToRemove = imagePreviews[index];

        if (previewToRemove?.startsWith('blob:')) {
            URL.revokeObjectURL(previewToRemove);
        }

        previewUrlsRef.current = previewUrlsRef.current.filter(
            (url) => url !== previewToRemove
        );

        setForm((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index),
        }));

        setImagePreviews((prev) =>
            prev.filter((_, i) => i !== index)
        );

        setFormError('');
    };

    // Create variant: validate, send to backend, then show the saved variant
    const createVariant = async (e) => {
        e.preventDefault();
        setFormError('');

        const attributes = {};

        for (const item of form.attributes) {
            const key = item.key.trim();
            const value = item.value.trim();

            if (key && value) {
                attributes[key] = value;
            }
        }

        if (Object.keys(attributes).length === 0) {
            setFormError(
                'Please enter at least one attribute, such as Size or Color.'
            );
            return;
        }

        const stock = Number(form.stock);

        if (
            form.stock === '' ||
            !Number.isInteger(stock) ||
            stock < 0
        ) {
            setFormError('Enter a valid whole-number stock quantity.');
            return;
        }

        const amount =
            form.amount === ''
                ? Number(product?.price?.amount ?? 0)
                : Number(form.amount);

        if (!Number.isFinite(amount) || amount < 0) {
            setFormError('Enter a valid price.');
            return;
        }

        const currency =
            form.currency || product?.price?.currency || 'INR';

        try {
            setSaving(true);

            // Send the real File objects to the backend
            const response = await handleAddproductvarient(productId, {
                images: form.images,
                stock,
                price: amount,
                currency,
                attribute: attributes,
            });

            // Use the variant saved by the backend (has _id and permanent image URLs)
            const saved = response?.varient ?? response?.data?.varient;
            const variantKey = saved?._id || `variant_${Date.now()}`;

            const variantToShow = saved ?? {
                images: imagePreviews.map((url) => ({ url })),
                stock,
                attribute: attributes,
                price: { amount, currency },
            };

            setProduct((prev) => ({
                ...prev,
                varient: {
                    ...(prev?.varient || {}),
                    [variantKey]: variantToShow,
                },
            }));

            console.log('New variant:', { [variantKey]: variantToShow });

            setForm({
                ...INITIAL_FORM,
                currency: product?.price?.currency || 'INR',
            });

            setImagePreviews([]);
            setShowForm(false);
        } catch (err) {
            setFormError(
                err?.response?.data?.message ||
                err.message ||
                'Unable to add variant'
            );
        } finally {
            setSaving(false);
        }
    };

    // Update stock locally (called when the stock field loses focus or Enter is pressed)
    const updateStock = (variantKey) => {
        const value = stockInputs[variantKey];

        // Nothing was edited
        if (value === undefined) return;

        const clearInput = () =>
            setStockInputs((prev) => {
                const next = { ...prev };
                delete next[variantKey];
                return next;
            });

        if (
            value === '' ||
            !Number.isInteger(Number(value)) ||
            Number(value) < 0
        ) {
            alert('Enter a valid stock quantity');
            clearInput();
            return;
        }

        const updatedStock = Number(value);

        setProduct((prev) => ({
            ...prev,
            varient: {
                ...prev.varient,
                [variantKey]: {
                    ...prev.varient[variantKey],
                    stock: updatedStock,
                },
            },
        }));

        clearInput();

        console.log('Updated stock:', {
            variantKey,
            stock: updatedStock,
        });
    };

    const handlePrevImage = () => {
        setSelectedImage(
            (prev) => (prev - 1 + images.length) % images.length
        );
    };

    const handleNextImage = () => {
        setSelectedImage(
            (prev) => (prev + 1) % images.length
        );
    };

    // Loading and error states
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F8F7F3] text-sm text-[#6E6452]">
                Loading product details...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#F8F7F3] px-4 text-center">
                <p className="text-sm text-red-700">
                    {error || 'Product not found'}
                </p>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="bg-[#1D1B17] px-5 py-2.5 text-xs uppercase tracking-wider text-white hover:bg-[#333029]"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-[#F8F7F3] px-4 py-8 text-[#1E1D19] selection:bg-[#E2DACB] sm:px-8 sm:py-12 lg:px-12">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');

                .font-editorial {
                    font-family: 'Playfair Display', Georgia, serif;
                }

                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }

                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }

                /* Hide the number input arrows in the stock field */
                .stock-input::-webkit-outer-spin-button,
                .stock-input::-webkit-inner-spin-button {
                    -webkit-appearance: none;
                    margin: 0;
                }

                .stock-input {
                    -moz-appearance: textfield;
                }
            `}</style>

            <div className="mx-auto w-full max-w-5xl">
                {/* Product heading */}
                <div className="mb-6 flex items-center justify-between">
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#868175]">
                        {displayTitle}
                    </span>

                    <button
                        type="button"
                        onClick={() => navigate('/seller/create-product')}
                        className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#2B2323] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#1D1717] active:scale-95 cursor-pointer"
                    >
                        + Add Product
                    </button>
                </div>

                {/* Product details */}
                <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-12">
                    {/* Product images */}
                    <div className="flex max-w-[340px] flex-col sm:max-w-[370px] md:col-span-5">
                        <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-[2px] bg-[#EAE6DD] shadow-sm">
                            <img
                                src={activeImage?.url || activeImage}
                                alt={activeImage?.alt || 'Product'}
                                className="h-full w-full object-cover transition duration-300"
                            />

                            {images.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={handlePrevImage}
                                        aria-label="Previous image"
                                        className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[2px] bg-white/90 text-[#292824] shadow-sm transition hover:bg-white active:scale-95"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleNextImage}
                                        aria-label="Next image"
                                        className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[2px] bg-white/90 text-[#292824] shadow-sm transition hover:bg-white active:scale-95"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </>
                            )}
                        </div>

                        {images.length > 1 && (
                            <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setSelectedImage(idx)}
                                        aria-label={`Select image ${idx + 1}`}
                                        className={`aspect-[3/4] w-[50px] shrink-0 overflow-hidden transition sm:w-[56px] ${
                                            activeIndex === idx
                                                ? 'ring-2 ring-[#1D1B17] opacity-100'
                                                : 'opacity-65 hover:opacity-100'
                                        }`}
                                    >
                                        <img
                                            src={img.url || img}
                                            alt={img.alt || `Image ${idx + 1}`}
                                            className="h-full w-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product information */}
                    <div className="flex flex-col pt-1 sm:pt-3 md:col-span-7">
                        <h1 className="font-editorial text-3xl font-normal uppercase leading-[1.15] tracking-tight text-[#1D1B17] sm:text-4xl lg:text-5xl">
                            {displayTitle.split('\n').map((line, idx) => (
                                <span key={idx} className="block">
                                    {line}
                                </span>
                            ))}
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-[#6E6A61]">
                            {displayDescription}
                        </p>

                        <div className="mt-4 text-base tracking-wide text-[#38352F]">
                            {displayPrice}
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-3">
                            <div className="border border-[#E6E1D6] bg-white p-4">
                                <p className="text-[10px] uppercase tracking-wider text-[#868175]">
                                    Total Variants
                                </p>
                                <p className="mt-2 text-2xl font-medium">
                                    {variantEntries.length}
                                </p>
                            </div>

                            <div className="border border-[#E6E1D6] bg-white p-4">
                                <p className="text-[10px] uppercase tracking-wider text-[#868175]">
                                    Total Stock
                                </p>
                                <p className="mt-2 text-2xl font-medium">
                                    {totalStock}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Variants and inventory */}
                <div className="mt-14 border-t border-[#E6E1D6] pt-8 sm:mt-18">
                    <div className="flex items-center justify-between gap-4">
                        <h2 className="font-editorial text-xl font-semibold uppercase tracking-wide text-[#1D1B17] sm:text-2xl">
                            Variants & Inventory
                        </h2>

                        <button
                            type="button"
                            onClick={() => {
                                setShowForm((prev) => !prev);
                                setFormError('');
                            }}
                            className="rounded-[2px] bg-[#2B2323] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#1D1717] active:scale-[0.99] sm:text-xs"
                        >
                            {showForm ? 'Cancel' : '+ Add New Variant'}
                        </button>
                    </div>

                    {/* Create variant form */}
                    {showForm && (
                        <div className="mt-6 w-full border border-[#E6E1D6] bg-[#FAF9F6] p-5 shadow-sm sm:p-8">
                            <div className="flex items-center justify-between border-b border-[#E8E4DA] pb-4">
                                <h3 className="font-editorial text-lg font-normal uppercase tracking-wider text-[#1D1B17] sm:text-xl">
                                    Create Variant
                                </h3>

                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="text-xs font-medium uppercase tracking-widest text-[#868175] hover:text-[#1D1B17]"
                                >
                                    Cancel
                                </button>
                            </div>

                            <form
                                onSubmit={createVariant}
                                className="mt-6 space-y-6"
                            >
                                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                    {/* Attributes */}
                                    <div>
                                        <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#868175]">
                                            Attributes (Size, Color, etc.) *
                                        </label>

                                        <div className="space-y-2.5">
                                            {form.attributes.map((attr, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex items-center gap-2"
                                                >
                                                    <input
                                                        type="text"
                                                        placeholder="Key (e.g. Size)"
                                                        value={attr.key}
                                                        onChange={(e) =>
                                                            updateAttribute(
                                                                idx,
                                                                'key',
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-1/2 min-w-0 border border-[#DCD6C9] bg-white px-3 py-2 text-xs outline-none focus:border-[#786C56]"
                                                    />

                                                    <input
                                                        type="text"
                                                        placeholder="Value (e.g. M)"
                                                        value={attr.value}
                                                        onChange={(e) =>
                                                            updateAttribute(
                                                                idx,
                                                                'value',
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-1/2 min-w-0 border border-[#DCD6C9] bg-white px-3 py-2 text-xs outline-none focus:border-[#786C56]"
                                                    />

                                                    {form.attributes.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeAttribute(idx)}
                                                            aria-label="Remove attribute"
                                                            className="px-1 text-xs text-[#9E9789] hover:text-red-600"
                                                        >
                                                            ✕
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={addAttribute}
                                            className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-[#6E6452] hover:text-[#1D1B17]"
                                        >
                                            + Add Attribute
                                        </button>
                                    </div>

                                    {/* Image file upload */}
                                    <div>
                                        <div className="mb-2 flex items-center justify-between">
                                            <label className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#868175]">
                                                Upload Images (Optional)
                                            </label>

                                            <span className="text-[10px] font-medium text-[#868175]">
                                                {form.images.length}/7
                                            </span>
                                        </div>

                                        <label className={`flex min-h-36 flex-col items-center justify-center border border-dashed border-[#CFC7B8] bg-white p-5 text-center transition ${
                                            form.images.length >= 7
                                                ? 'cursor-not-allowed opacity-50'
                                                : 'cursor-pointer hover:bg-[#F8F7F3]'
                                        }`}>
                                            <span className="text-3xl text-[#6E6452]">
                                                +
                                            </span>

                                            <span className="mt-2 text-xs font-medium text-[#1D1B17]">
                                                Choose image files
                                            </span>

                                            <span className="mt-1 text-[10px] text-[#868175]">
                                                JPG, PNG or WEBP · Maximum 7
                                            </span>

                                            <input
                                                type="file"
                                                accept="image/*"
                                                multiple
                                                disabled={form.images.length >= 7}
                                                onChange={handleImageFiles}
                                                className="hidden"
                                            />
                                        </label>

                                        {imagePreviews.length > 0 && (
                                            <div className="mt-4 grid grid-cols-3 gap-3">
                                                {imagePreviews.map((preview, idx) => (
                                                    <div
                                                        key={preview}
                                                        className="group relative"
                                                    >
                                                        <img
                                                            src={preview}
                                                            alt={`Selected image ${idx + 1}`}
                                                            className="aspect-square w-full border border-[#E6E1D6] object-cover"
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(idx)}
                                                            aria-label={`Remove image ${idx + 1}`}
                                                            className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center bg-white text-sm text-red-600 shadow hover:bg-red-50"
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {formError && (
                                            <p className="mt-3 text-xs text-red-700">
                                                {formError}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Price and stock */}
                                <div className="grid grid-cols-1 gap-6 border-t border-[#E8E4DA] pt-5 md:grid-cols-2">
                                    <div>
                                        <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#868175]">
                                            Initial Stock *
                                        </label>

                                        <input
                                            type="number"
                                            min="0"
                                            step="1"
                                            required
                                            value={form.stock}
                                            onChange={(e) =>
                                                updateForm('stock', e.target.value)
                                            }
                                            placeholder="0"
                                            className="w-full border border-[#DCD6C9] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#786C56]"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#868175]">
                                            Price Amount *
                                        </label>

                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={form.amount}
                                                onChange={(e) =>
                                                    updateForm('amount', e.target.value)
                                                }
                                                placeholder={`Default: ${product.price?.amount ?? 0}`}
                                                className="min-w-0 flex-1 border border-[#DCD6C9] bg-white px-3 py-2.5 text-xs outline-none focus:border-[#786C56]"
                                            />

                                            <select
                                                value={form.currency}
                                                onChange={(e) =>
                                                    updateForm('currency', e.target.value)
                                                }
                                                className="w-24 border border-[#DCD6C9] bg-white px-2 py-2.5 text-xs outline-none focus:border-[#786C56]"
                                            >
                                                <option value="INR">INR</option>
                                                <option value="USD">USD</option>
                                                <option value="EUR">EUR</option>
                                                <option value="GBP">GBP</option>
                                                <option value="JPY">JPY</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {formError && (
                                    <p className="text-xs text-red-700">
                                        {formError}
                                    </p>
                                )}

                                <div className="flex justify-end border-t border-[#E8E4DA] pt-5">
                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="bg-[#2B2323] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#1D1717] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {saving ? 'Saving...' : 'Save Variant'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Variant list (simple rows) */}
                    {variantEntries.length === 0 ? (
                        <div className="py-14 text-center sm:py-16">
                            <p className="text-sm text-[#9E9A90]">
                                No variants have been created yet.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-6 space-y-4">
                            {variantEntries.map(([variantKey, variant], index) => {
                                const firstImage = variant?.images?.[0];

                                const imageUrl =
                                    typeof firstImage === 'string'
                                        ? firstImage
                                        : firstImage?.url;

                                const attributes = variant?.attribute
                                    ? Object.entries(variant.attribute)
                                    : [];

                                const stock = Number(variant?.stock) || 0;

                                const currency =
                                    variant?.price?.currency ||
                                    product.price?.currency ||
                                    'INR';

                                const amount = Number(
                                    variant?.price?.amount ??
                                    product.price?.amount ??
                                    0
                                );

                                return (
                                    <div
                                        key={variantKey}
                                        className="border border-[#EFEBE2] bg-white px-5 py-5 sm:px-6"
                                    >
                                        <div className="flex items-start gap-4">
                                            {/* Thumbnail */}
                                            <div className="h-[68px] w-14 shrink-0 overflow-hidden bg-[#EAE6DD]">
                                                {imageUrl && (
                                                    <img
                                                        src={imageUrl}
                                                        alt={`Variant ${index + 1}`}
                                                        className="h-full w-full object-cover"
                                                    />
                                                )}
                                            </div>

                                            {/* Attributes and price */}
                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap gap-2">
                                                    {attributes.length > 0 ? (
                                                        attributes.map(([key, value]) => (
                                                            <span
                                                                key={key}
                                                                className="inline-flex items-center gap-2 bg-[#F3F1EB] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider"
                                                            >
                                                                <span className="text-[#A39E92]">
                                                                    {key}
                                                                </span>
                                                                <span className="text-[#1D1B17]">
                                                                    {value}
                                                                </span>
                                                            </span>
                                                        ))
                                                    ) : (
                                                        <span className="bg-[#F3F1EB] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#1D1B17]">
                                                            Default variant
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="mt-2.5 text-sm text-[#3A372F]">
                                                    Base Price
                                                    <span className="ml-3 font-medium text-[#1D1B17]">
                                                        {currency}{' '}
                                                        {amount.toLocaleString('en-IN')}
                                                    </span>
                                                </p>
                                            </div>
                                        </div>

                                        {/* Current stock (edit, then press Enter or click away to save) */}
                                        <div className="mt-6 flex items-end justify-between gap-4">
                                            <label
                                                htmlFor={`stock-${variantKey}`}
                                                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#868175]"
                                            >
                                                Current Stock
                                            </label>

                                            <input
                                                id={`stock-${variantKey}`}
                                                type="number"
                                                min="0"
                                                step="1"
                                                value={
                                                    stockInputs[variantKey] ??
                                                    String(stock)
                                                }
                                                onChange={(e) =>
                                                    setStockInputs((prev) => ({
                                                        ...prev,
                                                        [variantKey]: e.target.value,
                                                    }))
                                                }
                                                onBlur={() => updateStock(variantKey)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') {
                                                        e.currentTarget.blur();
                                                    }
                                                }}
                                                className="stock-input w-24 border-b border-[#DCD6C9] bg-transparent pb-1 text-right text-sm font-medium text-[#1D1B17] outline-none focus:border-[#786C56]"
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Sellerproduct;