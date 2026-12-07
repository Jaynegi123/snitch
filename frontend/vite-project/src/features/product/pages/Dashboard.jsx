import React, { useEffect } from 'react';
import { useproduct } from '../hook/useproduct';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const { handlegetsellerproduct } = useproduct();
    const navigate = useNavigate();

    useEffect(() => {
        handlegetsellerproduct();
    }, []);

    const sellerproducts = useSelector(
        state => state.product.sellerproduct
    );

    console.log(sellerproducts);

    return (
        <div className="min-h-screen bg-[#82786A] px-4 py-10 sm:px-6">

            <div className="max-w-7xl mx-auto">

                {/* Dashboard Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Seller Dashboard
                        </h1>

                        <p className="text-stone-200 mt-2">
                            Manage all your products in one place.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                        {/* Total Products */}
                        <div className="flex items-center gap-3 h-12 pl-2.5 pr-5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 shadow-md">
                            <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/90 text-stone-800">
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                                    />
                                </svg>
                            </div>

                            <div className="leading-none">
                                <p className="text-[11px] uppercase tracking-wider text-stone-200">
                                    Total Products
                                </p>

                                <h2 className="text-lg font-bold text-white mt-1">
                                    {sellerproducts?.length || 0}
                                </h2>
                            </div>
                        </div>

                        {/* Add Product Button */}
                        <button
                            onClick={() => navigate('/seller/create-product')}
                            className="group inline-flex items-center gap-2.5 h-12 pl-3 pr-5 rounded-xl bg-stone-900 text-white text-sm font-semibold tracking-wide shadow-lg shadow-black/25 ring-1 ring-white/10 hover:bg-black hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 transition-all duration-200"
                        >
                            <span className="flex items-center justify-center h-7 w-7 rounded-lg bg-amber-400 text-stone-900 group-hover:rotate-90 transition-transform duration-300">
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 4v16m8-8H4"
                                    />
                                </svg>
                            </span>
                            <span>Add Product</span>
                        </button>

                        {/* Login Button */}
                        <button
                            onClick={() => navigate('/login')}
                            className="group inline-flex items-center gap-2 h-12 px-5 rounded-xl bg-transparent text-white text-sm font-semibold tracking-wide border border-white/50 hover:bg-white hover:text-stone-900 hover:border-white hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 transition-all duration-200"
                        >
                            <svg
                                className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"
                                />
                            </svg>
                            <span>Login</span>
                        </button>

                    </div>
                </div>

                {/* Product Cards */}
                {!sellerproducts || sellerproducts.length === 0 ? (

                    <div className="bg-white rounded-2xl p-10 text-center shadow-md">
                        <h2 className="text-2xl font-semibold text-stone-800">
                            No Products Found
                        </h2>

                        <p className="text-stone-500 mt-2">
                            Your products will appear here.
                        </p>
                    </div>

                ) : (

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                        {sellerproducts.map((product) => (

                            <div
                                key={product._id}
                                onClick={() => navigate(`/seller/product/${product._id}`)}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 ease-in-out cursor-pointer"
                            >

                                {/* Product Image */}
                                <div className="h-56 bg-stone-100 flex items-center justify-center overflow-hidden">

                                    {product.images?.length > 0 ? (

                                        <img
                                            src={
                                                typeof product.images[0] === 'string'
                                                    ? product.images[0]
                                                    : product.images[0].url
                                            }
                                            alt={product.title}
                                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                                        />

                                    ) : (

                                        <p className="text-stone-400">
                                            No Image Available
                                        </p>

                                    )}

                                </div>

                                {/* Product Details */}
                                <div className="p-5">

                                    <h2 className="text-xl font-bold text-stone-800 truncate">
                                        {product.title}
                                    </h2>

                                    <p className="text-stone-500 text-sm mt-2 h-10 overflow-hidden">
                                        {product.description}
                                    </p>

                                    {/* Price */}
                                    <div className="mt-4 flex items-center justify-between gap-2">

                                        <p className="text-xl font-bold text-amber-700">
                                            {product.price?.currency || 'INR'}{' '}
                                            {product.price?.amount}
                                        </p>

                                        <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                                            Listed
                                        </span>

                                    </div>

                                    {/* Date */}
                                    <div className="border-t border-stone-200 mt-4 pt-3">

                                        <p className="text-xs text-stone-500">
                                            Added on{' '}
                                            {product.createdAt
                                                ? new Date(
                                                    product.createdAt
                                                ).toLocaleDateString('en-IN')
                                                : 'N/A'}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default Dashboard;