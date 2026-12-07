// import React, { useState } from 'react';
// import { User, Mail, Phone, Lock, Eye, EyeOff, Store, ArrowRight, Sparkles, ShieldCheck, AlertCircle } from 'lucide-react';
// import { useAuth } from '../../../hook/useauth.js';
// import { useNavigate, Link } from 'react-router-dom';
// import Continuewithgoogle from '../../../components/Continuewithgoogle.jsx';

// function Register() {
//   const { handleRegister } = useAuth();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     contactNumber: '',
//     password: '',
//     isSeller: false,
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [apiError, setApiError] = useState('');
//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//     // Clear field error on change
//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: '' }));
//     }
//     if (apiError) {
//       setApiError('');
//     }
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.fullName.trim()) {
//       newErrors.fullName = 'Full name is required';
//     } else if (formData.fullName.trim().length < 3) {
//       newErrors.fullName = 'Full name must be at least 3 characters';
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = 'Email address is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
//       newErrors.email = 'Please enter a valid email address';
//     }

//     if (!formData.contactNumber.trim()) {
//       newErrors.contactNumber = 'Contact number is required';
//     } else if (!/^\d{10}$/.test(formData.contactNumber.trim())) {
//       newErrors.contactNumber = 'Contact must be a valid 10-digit phone number';
//     }

//     if (!formData.password) {
//       newErrors.password = 'Password is required';
//     } else if (formData.password.length < 6) {
//       newErrors.password = 'Password must be at least 6 characters';
//     }
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setApiError('');

//     const validationErrors = validate();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     setIsSubmitting(true);
//     try {
//       const data = await handleRegister({
//         email: formData.email.trim(),
//         contact: formData.contactNumber.trim(),
//         password: formData.password,
//         fullname: formData.fullName.trim(),
//         isSeller: formData.isSeller,
//       });
//       if (formData.isSeller) {
//         navigate('/seller/dashboard');
//       } else {
//         navigate('/');
//       }
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         err.response?.data?.errors?.[0]?.msg ||
//         'Registration failed. Please try again.';
//       setApiError(msg);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#0b0b0e] text-neutral-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden selection:bg-amber-500 selection:text-neutral-950 font-sans">
//       {/* Background Decorative Ambient Glows */}
//       <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
//       <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none" />
//       <div className="absolute inset-0 bg-ambient-grid opacity-30 pointer-events-none" />

//       {/* Main Container */}
//       <div className="w-full max-w-lg relative z-10">
//         {/* Brand & Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-b from-amber-400/20 to-amber-500/5 border border-amber-500/30 mb-4 shadow-lg shadow-amber-500/10">
//             <Sparkles className="w-7 h-7 text-amber-400" />
//           </div>
//           <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
//             Create an Account
//           </h1>
//           <p className="text-neutral-400 text-sm sm:text-base max-w-sm mx-auto">
//             Join us today and experience seamless performance with golden elegance.
//           </p>
//         </div>

//         {/* Form Card */}
//         <div className="bg-[#121217]/80 border border-amber-500/20 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-amber-500/30">
//           {/* Top accent light strip */}
//           <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-80" />

//           {/* API Error Alert Banner */}
//           {apiError && (
//             <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 flex items-start gap-3 text-sm animate-fade-in">
//               <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
//               <span>{apiError}</span>
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Full Name */}
//             <div className="space-y-2">
//               <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 block">
//                 Full Name
//               </label>
//               <div className="relative flex items-center">
//                 <User className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none transition-colors group-focus-within:text-amber-400" />
//                 <input
//                   type="text"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   placeholder="John Doe"
//                   className={`w-full bg-neutral-900/90 border ${errors.fullName ? 'border-red-500/80 focus:ring-red-500' : 'border-neutral-800 focus:border-amber-500 focus:ring-amber-500/20'
//                     } text-neutral-100 placeholder-neutral-500 text-sm rounded-xl pl-12 pr-4 py-3.5 outline-none transition-all duration-200 focus:ring-4`}
//                 />
//               </div>
//               {errors.fullName && <p className="text-xs text-red-400 mt-1 pl-1">{errors.fullName}</p>}
//             </div>

//             {/* Email Address */}
//             <div className="space-y-2">
//               <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 block">
//                 Email Address
//               </label>
//               <div className="relative flex items-center">
//                 <Mail className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="john@example.com"
//                   className={`w-full bg-neutral-900/90 border ${errors.email ? 'border-red-500/80 focus:ring-red-500' : 'border-neutral-800 focus:border-amber-500 focus:ring-amber-500/20'
//                     } text-neutral-100 placeholder-neutral-500 text-sm rounded-xl pl-12 pr-4 py-3.5 outline-none transition-all duration-200 focus:ring-4`}
//                 />
//               </div>
//               {errors.email && <p className="text-xs text-red-400 mt-1 pl-1">{errors.email}</p>}
//             </div>

//             {/* Contact Number */}
//             <div className="space-y-2">
//               <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 block">
//                 Contact Number (10 digits)
//               </label>
//               <div className="relative flex items-center">
//                 <Phone className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none" />
//                 <input
//                   type="tel"
//                   name="contactNumber"
//                   value={formData.contactNumber}
//                   onChange={handleChange}
//                   placeholder="9876543210"
//                   maxLength={10}
//                   className={`w-full bg-neutral-900/90 border ${errors.contactNumber ? 'border-red-500/80 focus:ring-red-500' : 'border-neutral-800 focus:border-amber-500 focus:ring-amber-500/20'
//                     } text-neutral-100 placeholder-neutral-500 text-sm rounded-xl pl-12 pr-4 py-3.5 outline-none transition-all duration-200 focus:ring-4`}
//                 />
//               </div>
//               {errors.contactNumber && <p className="text-xs text-red-400 mt-1 pl-1">{errors.contactNumber}</p>}
//             </div>

//             {/* Password */}
//             <div className="space-y-2">
//               <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 block">
//                 Password
//               </label>
//               <div className="relative flex items-center">
//                 <Lock className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none" />
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   placeholder="••••••••••••"
//                   className={`w-full bg-neutral-900/90 border ${errors.password ? 'border-red-500/80 focus:ring-red-500' : 'border-neutral-800 focus:border-amber-500 focus:ring-amber-500/20'
//                     } text-neutral-100 placeholder-neutral-500 text-sm rounded-xl pl-12 pr-12 py-3.5 outline-none transition-all duration-200 focus:ring-4`}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-4 text-neutral-400 hover:text-amber-400 transition-colors focus:outline-none cursor-pointer"
//                   aria-label="Toggle password visibility"
//                 >
//                   {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                 </button>
//               </div>
//               {errors.password && <p className="text-xs text-red-400 mt-1 pl-1">{errors.password}</p>}
//             </div>

//             {/* isSeller Checkbox Section */}
//             <div className="pt-2">
//               <label
//                 htmlFor="isSeller"
//                 className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${formData.isSeller
//                     ? 'bg-amber-500/10 border-amber-500/50 shadow-md shadow-amber-500/5'
//                     : 'bg-neutral-900/50 border-neutral-800 hover:border-neutral-700'
//                   }`}
//               >
//                 <div className="relative flex items-center mt-0.5">
//                   <input
//                     type="checkbox"
//                     id="isSeller"
//                     name="isSeller"
//                     checked={formData.isSeller}
//                     onChange={handleChange}
//                     className="sr-only peer"
//                   />
//                   <div className="w-5 h-5 border-2 rounded-md border-neutral-600 peer-checked:bg-amber-500 peer-checked:border-amber-500 transition-all flex items-center justify-center">
//                     {formData.isSeller && <span className="text-neutral-950 font-bold text-xs">✓</span>}
//                   </div>
//                 </div>

//                 <div className="flex-1 text-left">
//                   <div className="flex items-center gap-2">
//                     <span className="text-sm font-medium text-white">Register as a Seller</span>
//                     <Store className={`w-4 h-4 ${formData.isSeller ? 'text-amber-400' : 'text-neutral-400'}`} />
//                   </div>
//                   <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
//                     Enable merchant tools to list products, track inventory, and handle customer sales.
//                   </p>
//                 </div>
//               </label>
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className="w-full golden-glow-button bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-neutral-950 font-bold rounded-xl py-4 px-6 text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed mt-4"
//             >
//               {isSubmitting ? (
//                 <div className="w-5 h-5 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
//               ) : (
//                 <>
//                   <span>Create Account</span>
//                   <ArrowRight className="w-4 h-4 stroke-[2.5]" />
//                 </>
//               )}
//             </button>
//           </form>

//           {/* Subtle Footer inside Card */}
//           <div className="mt-8 pt-6 border-t border-neutral-800/80 text-center text-xs text-neutral-400 flex items-center justify-between">
//            <Continuewithgoogle/>
//             <div>
//               Already registered?{' '}
//               <Link to="/login" className="text-amber-400 hover:text-amber-300 font-semibold hover:underline">
//                 Sign in
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Footer info */}
//         <p className="text-center text-xs text-neutral-400 mt-8">
//           By registering, you agree to our{' '}
//           <a href="#" className="underline hover:text-neutral-300">Terms of Service</a> and{' '}
//           <a href="#" className="underline hover:text-neutral-300">Privacy Policy</a>.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Register;

import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Eye, EyeOff, Store, AlertCircle, ShoppingBag, Truck } from 'lucide-react';
import { useAuth } from '../../../hook/useauth.js';
import { useNavigate, Link } from 'react-router-dom';
import Continuewithgoogle from '../../../components/Continuewithgoogle.jsx';

function Register() {
  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    contactNumber: '',
    password: '',
    isSeller: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) {
      setApiError('');
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = 'Contact number is required';
    } else if (!/^\d{10}$/.test(formData.contactNumber.trim())) {
      newErrors.contactNumber = 'Contact must be a valid 10-digit phone number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const data = await handleRegister({
        email: formData.email.trim(),
        contact: formData.contactNumber.trim(),
        password: formData.password,
        fullname: formData.fullName.trim(),
        isSeller: formData.isSeller,
      });
      if (formData.isSeller) {
        navigate('/seller/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Registration failed. Please try again.';
      setApiError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-200 via-amber-100 to-orange-200 text-slate-800 flex items-center relative overflow-hidden selection:bg-amber-300 selection:text-amber-950 font-sans">
      {/* Soft background glows */}
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] bg-amber-300/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] bg-orange-300/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#b453091f_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Left info panel (desktop only) */}
        <aside className="hidden lg:block">
          <h2 className="text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Join our marketplace,
            <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              shop or start selling.
            </span>
          </h2>
          <p className="mt-5 text-slate-700 text-base max-w-md leading-relaxed">
            Create your account to discover great products, track every order and check out faster.
            Want to sell? Register as a seller and manage your own products and sales.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-amber-200 shadow-sm text-amber-700 shrink-0">
                <ShoppingBag className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Shop with ease</p>
                <p className="text-sm text-slate-600">Browse products and check out in a few simple steps.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-amber-200 shadow-sm text-amber-700 shrink-0">
                <Truck className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Track every order</p>
                <p className="text-sm text-slate-600">Know where your package is, from checkout to delivery.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-amber-200 shadow-sm text-amber-700 shrink-0">
                <Store className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Sell your products</p>
                <p className="text-sm text-slate-600">Register as a seller to list items, track inventory and manage sales.</p>
              </div>
            </li>
          </ul>
        </aside>

        {/* Form column */}
        <div className="w-full max-w-md lg:max-w-lg mx-auto">
          {/* Form Card */}
          <div className="bg-white border border-slate-300/70 rounded-3xl p-5 sm:p-7 shadow-2xl shadow-amber-900/10 relative overflow-hidden">
            {/* Top accent strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500" />

            {/* Header */}
            <div className="text-center mb-5 pt-1">
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 mb-1">
                Create an Account
              </h1>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Sign up to shop your favourites, track your orders and check out faster.
              </p>
            </div>

            {/* API Error Alert Banner */}
            {apiError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{apiError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-800 block">
                  Full Name
                </label>
                <div className="relative flex items-center group">
                  <User className="absolute left-3.5 w-[18px] h-[18px] text-slate-500 pointer-events-none transition-colors group-focus-within:text-amber-600" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`w-full bg-slate-100/80 border ${errors.fullName
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 hover:border-slate-400 focus:border-amber-500 focus:ring-amber-100'
                      } text-slate-900 placeholder-slate-500 text-sm rounded-xl pl-11 pr-4 py-2.5 outline-none transition-all duration-200 focus:bg-white focus:ring-4`}
                  />
                </div>
                {errors.fullName && <p className="text-xs text-red-600 mt-1 pl-1">{errors.fullName}</p>}
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-800 block">
                  Email Address
                </label>
                <div className="relative flex items-center group">
                  <Mail className="absolute left-3.5 w-[18px] h-[18px] text-slate-500 pointer-events-none transition-colors group-focus-within:text-amber-600" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full bg-slate-100/80 border ${errors.email
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 hover:border-slate-400 focus:border-amber-500 focus:ring-amber-100'
                      } text-slate-900 placeholder-slate-500 text-sm rounded-xl pl-11 pr-4 py-2.5 outline-none transition-all duration-200 focus:bg-white focus:ring-4`}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-600 mt-1 pl-1">{errors.email}</p>}
              </div>

              {/* Contact Number */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-800 block">
                  Contact Number (10 digits)
                </label>
                <div className="relative flex items-center group">
                  <Phone className="absolute left-3.5 w-[18px] h-[18px] text-slate-500 pointer-events-none transition-colors group-focus-within:text-amber-600" />
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="9876543210"
                    maxLength={10}
                    className={`w-full bg-slate-100/80 border ${errors.contactNumber
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 hover:border-slate-400 focus:border-amber-500 focus:ring-amber-100'
                      } text-slate-900 placeholder-slate-500 text-sm rounded-xl pl-11 pr-4 py-2.5 outline-none transition-all duration-200 focus:bg-white focus:ring-4`}
                  />
                </div>
                {errors.contactNumber && <p className="text-xs text-red-600 mt-1 pl-1">{errors.contactNumber}</p>}
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-slate-800 block">
                  Password
                </label>
                <div className="relative flex items-center group">
                  <Lock className="absolute left-3.5 w-[18px] h-[18px] text-slate-500 pointer-events-none transition-colors group-focus-within:text-amber-600" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    className={`w-full bg-slate-100/80 border ${errors.password
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 hover:border-slate-400 focus:border-amber-500 focus:ring-amber-100'
                      } text-slate-900 placeholder-slate-500 text-sm rounded-xl pl-11 pr-11 py-2.5 outline-none transition-all duration-200 focus:bg-white focus:ring-4`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-slate-500 hover:text-amber-600 transition-colors focus:outline-none cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-600 mt-1 pl-1">{errors.password}</p>}
              </div>

              {/* isSeller Checkbox Section */}
              <div className="pt-1">
                <label
                  htmlFor="isSeller"
                  className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-200 cursor-pointer ${formData.isSeller
                      ? 'bg-amber-50 border-amber-400 shadow-md shadow-amber-500/10'
                      : 'bg-slate-50 border-slate-300 hover:border-slate-400'
                    }`}
                >
                  <div className="relative flex items-center mt-0.5">
                    <input
                      type="checkbox"
                      id="isSeller"
                      name="isSeller"
                      checked={formData.isSeller}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-5 h-5 border-2 rounded-md border-slate-400 bg-white peer-checked:bg-amber-500 peer-checked:border-amber-500 peer-focus-visible:ring-4 peer-focus-visible:ring-amber-100 transition-all flex items-center justify-center">
                      {formData.isSeller && <span className="text-white font-bold text-xs leading-none">✓</span>}
                    </div>
                  </div>

                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">Register as a Seller</span>
                      <Store className={`w-4 h-4 ${formData.isSeller ? 'text-amber-600' : 'text-slate-500'}`} />
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Enable merchant tools to list products, track inventory, and handle customer sales.
                    </p>
                  </div>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-neutral-900 font-bold rounded-xl py-3 px-6 text-sm tracking-wide shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 transition-all duration-200 flex items-center justify-center cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg mt-1"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-neutral-900 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>Create Account</span>
                )}
              </button>
            </form>

            {/* Subtle Footer inside Card */}
            <div className="mt-5 pt-4 border-t border-slate-200 text-center text-sm text-slate-600 flex flex-col items-center gap-3">
              <Continuewithgoogle/>
              <div>
                Already registered?{' '}
                <Link to="/login" className="text-amber-800 hover:text-amber-900 font-semibold hover:underline">
                  Sign in
                </Link>
              </div>
            </div>
          </div>

          {/* Footer info */}
          <p className="text-center text-xs text-slate-600 mt-4">
            By registering, you agree to our{' '}
            <a href="#" className="underline hover:text-slate-900">Terms of Service</a> and{' '}
            <a href="#" className="underline hover:text-slate-900">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
