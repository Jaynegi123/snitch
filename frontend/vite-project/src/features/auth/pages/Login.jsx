// import React, { useState } from 'react';
// import { Mail, Lock, Eye, EyeOff, Sparkles, ShieldCheck, AlertCircle, ArrowRight, LogIn } from 'lucide-react';
// import { useAuth } from '../../../hook/useauth.js';
// import { useNavigate, Link } from 'react-router-dom';

// function Login() {
//   const { handlelogin } = useAuth();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     rememberMe: false,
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

//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: '' }));
//     }
//     if (apiError) {
//       setApiError('');
//     }
//   };

//   const validate = () => {
//     const newErrors = {};

//     if (!formData.email.trim()) {
//       newErrors.email = 'Email address is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
//       newErrors.email = 'Please enter a valid email address';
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
//       const data = await handlelogin({
//         email: formData.email.trim(),
//         password: formData.password,
//       });

//       if (data?.user?.role === "seller") {
//         navigate('/seller/dashboard');
//       } else {
//         navigate('/');
//       }
//     } catch (err) {
//       const msg =
//         err.response?.data?.message ||
//         err.response?.data?.errors?.[0]?.msg ||
//         'Login failed. Please check your credentials.';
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
//             Welcome Back
//           </h1>
//           <p className="text-neutral-400 text-sm sm:text-base max-w-sm mx-auto">
//             Sign in to access your golden workspace and managed account.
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
//             {/* Email Address */}
//             <div className="space-y-2">
//               <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 block">
//                 Email Address
//               </label>
//               <div className="relative flex items-center">
//                 <Mail className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none transition-colors group-focus-within:text-amber-400" />
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="john@example.com"
//                   className={`w-full bg-neutral-900/90 border ${errors.email
//                     ? 'border-red-500/80 focus:ring-red-500'
//                     : 'border-neutral-800 focus:border-amber-500 focus:ring-amber-500/20'
//                     } text-neutral-100 placeholder-neutral-500 text-sm rounded-xl pl-12 pr-4 py-3.5 outline-none transition-all duration-200 focus:ring-4`}
//                 />
//               </div>
//               {errors.email && <p className="text-xs text-red-400 mt-1 pl-1">{errors.email}</p>}
//             </div>

//             {/* Password */}
//             <div className="space-y-2">
//               <div className="flex items-center justify-between">
//                 <label className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 block">
//                   Password
//                 </label>
//                 <a
//                   href="#"
//                   className="text-xs text-neutral-400 hover:text-amber-400 transition-colors"
//                 >
//                   Forgot password?
//                 </a>
//               </div>
//               <div className="relative flex items-center">
//                 <Lock className="absolute left-4 w-5 h-5 text-neutral-400 pointer-events-none" />
//                 <input
//                   type={showPassword ? 'text' : 'password'}
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                   placeholder="••••••••••••"
//                   className={`w-full bg-neutral-900/90 border ${errors.password
//                     ? 'border-red-500/80 focus:ring-red-500'
//                     : 'border-neutral-800 focus:border-amber-500 focus:ring-amber-500/20'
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

//             {/* Remember Me Checkbox */}
//             <div className="flex items-center justify-between pt-1">
//               <label htmlFor="rememberMe" className="flex items-center gap-2.5 cursor-pointer group select-none">
//                 <div className="relative flex items-center">
//                   <input
//                     type="checkbox"
//                     id="rememberMe"
//                     name="rememberMe"
//                     checked={formData.rememberMe}
//                     onChange={handleChange}
//                     className="sr-only peer"
//                   />
//                   <div className="w-4 h-4 border border-neutral-700 rounded bg-neutral-900 peer-checked:bg-amber-500 peer-checked:border-amber-500 transition-all flex items-center justify-center group-hover:border-neutral-500">
//                     {formData.rememberMe && <span className="text-neutral-950 font-bold text-[10px]">✓</span>}
//                   </div>
//                 </div>
//                 <span className="text-xs text-neutral-400 group-hover:text-neutral-300 transition-colors">
//                   Remember me for 30 days
//                 </span>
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
//                   <LogIn className="w-4 h-4 stroke-[2.5]" />
//                   <span>Sign In</span>
//                   <ArrowRight className="w-4 h-4 stroke-[2.5]" />
//                 </>
//               )}
//             </button>
//           </form>

//           {/* Card Footer */}
//           <div className="mt-8 pt-6 border-t border-neutral-800/80 text-center text-xs text-neutral-400 flex items-center justify-between">
//             <div>
//               New here?{' '}
//               <Link to="/register" className="text-amber-400 hover:text-amber-300 font-semibold hover:underline">
//                 Create an account
//               </Link>
//             </div>
//           </div>
//         </div>
//         {/* Footer info */}
//         <p className="text-center text-xs text-neutral-400 mt-8">
//           By signing in, you agree to our{' '}
//           <a href="#" className="underline hover:text-neutral-300">Terms of Service</a> and{' '}
//           <a href="#" className="underline hover:text-neutral-300">Privacy Policy</a>.
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, AlertCircle, Truck, Store } from 'lucide-react';
import { useAuth } from '../../../hook/useauth.js';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const { handlelogin } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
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

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) {
      setApiError('');
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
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
      const data = await handlelogin({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (data?.user?.role === "seller") {
        navigate('/seller/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.msg ||
        'Login failed. Please check your credentials.';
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

      <div className="relative z-10 w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Left info panel (desktop only) */}
        <aside className="hidden lg:block">
          <h2 className="text-4xl xl:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Shop what you love,
            <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              sell what you make.
            </span>
          </h2>
          <p className="mt-5 text-slate-700 text-base max-w-md leading-relaxed">
            Sign in to track your orders, keep your favourites close and check out faster. Sellers
            can jump straight into their dashboard to manage products and sales.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-amber-200 shadow-sm text-amber-700 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Safe and secure account</p>
                <p className="text-sm text-slate-600">Your details stay protected every time you sign in.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-amber-200 shadow-sm text-amber-700 shrink-0">
                <Truck className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Easy order tracking</p>
                <p className="text-sm text-slate-600">Follow every order from checkout to your doorstep.</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-amber-200 shadow-sm text-amber-700 shrink-0">
                <Store className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900">Built for buyers and sellers</p>
                <p className="text-sm text-slate-600">Shoppers get their orders, sellers get their store dashboard.</p>
              </div>
            </li>
          </ul>
        </aside>

        {/* Form column */}
        <div className="w-full max-w-md lg:max-w-lg mx-auto">
          {/* Form Card */}
          <div className="bg-white border border-slate-300/70 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-amber-900/10 relative overflow-hidden">
            {/* Top accent strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500" />

            {/* Header */}
            <div className="text-center mb-8 pt-2">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2">
                Welcome Back
              </h1>
              <p className="text-slate-600 text-sm sm:text-base max-w-sm mx-auto">
                Sign in to continue shopping, track your orders and manage your account.
              </p>
            </div>

            {/* API Error Alert Banner */}
            {apiError && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 text-sm">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{apiError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Address */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-800 block">
                  Email Address
                </label>
                <div className="relative flex items-center group">
                  <Mail className="absolute left-4 w-5 h-5 text-slate-500 pointer-events-none transition-colors group-focus-within:text-amber-600" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full bg-slate-100/80 border ${errors.email
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 hover:border-slate-400 focus:border-amber-500 focus:ring-amber-100'
                      } text-slate-900 placeholder-slate-500 text-sm rounded-xl pl-12 pr-4 py-3.5 outline-none transition-all duration-200 focus:bg-white focus:ring-4`}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-600 mt-1 pl-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-800 block">
                    Password
                  </label>
                  <a
                    href="#"
                    className="text-xs font-medium text-amber-800 hover:text-amber-900 hover:underline transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative flex items-center group">
                  <Lock className="absolute left-4 w-5 h-5 text-slate-500 pointer-events-none transition-colors group-focus-within:text-amber-600" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••••••"
                    className={`w-full bg-slate-100/80 border ${errors.password
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                      : 'border-slate-300 hover:border-slate-400 focus:border-amber-500 focus:ring-amber-100'
                      } text-slate-900 placeholder-slate-500 text-sm rounded-xl pl-12 pr-12 py-3.5 outline-none transition-all duration-200 focus:bg-white focus:ring-4`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 text-slate-500 hover:text-amber-600 transition-colors focus:outline-none cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-600 mt-1 pl-1">{errors.password}</p>}
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center justify-between pt-1">
                <label htmlFor="rememberMe" className="flex items-center gap-2.5 cursor-pointer group select-none">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-[18px] h-[18px] border border-slate-400 rounded bg-white peer-checked:bg-amber-500 peer-checked:border-amber-500 peer-focus-visible:ring-4 peer-focus-visible:ring-amber-100 transition-all flex items-center justify-center group-hover:border-amber-500">
                      {formData.rememberMe && <span className="text-white font-bold text-[11px] leading-none">✓</span>}
                    </div>
                  </div>
                  <span className="text-sm text-slate-700 group-hover:text-slate-900 transition-colors">
                    Remember me for 30 days
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-neutral-900 font-bold rounded-xl py-3.5 px-6 text-sm tracking-wide shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 transition-all duration-200 flex items-center justify-center cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-lg mt-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-neutral-900 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>

            {/* Card Footer */}
            <div className="mt-8 pt-6 border-t border-slate-200 text-center text-sm text-slate-600">
              New here?{' '}
              <Link to="/register" className="text-amber-800 hover:text-amber-900 font-semibold hover:underline">
                Create an account
              </Link>
            </div>
          </div>

          {/* Footer info */}
          <p className="text-center text-xs text-slate-600 mt-6">
            By signing in, you agree to our{' '}
            <a href="#" className="underline hover:text-slate-900">Terms of Service</a> and{' '}
            <a href="#" className="underline hover:text-slate-900">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;