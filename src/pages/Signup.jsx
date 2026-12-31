
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    Landmark,
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Loader2,
} from "lucide-react";
import { supabase } from "../lib/Supabase";

function Signup() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const { name, email, password, confirmPassword } = formData;

        if (!name.trim() || !email.trim() || !password) {
            setError("Please fill in all required fields.");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const { data, error } = await supabase.auth.signUp({
                email: email.trim(),
                password,
                options: {
                    data: {
                        full_name: name.trim(),
                    },
                },
            });

            if (error) throw error;

            if (data.session) {
                setSuccess("Account created successfully! Welcome to MiniMuseum.");
            } else {
                setSuccess(
                    "Account created! Please check your email and confirm your account before logging in."
                );
            }

            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
            });

        } catch (err) {
            setError(err.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="relative min-h-screen flex items-center justify-center
      bg-cover bg-center bg-fixed px-4 py-10"
            style={{
                backgroundImage: "url('/images/museum-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Dark background overlay */}
            <div className="absolute inset-0 bg-black/55"></div>

            {/* Main content */}
            <div className="relative z-10 w-full max-w-md">

                {/* Logo */}
                <div className="mb-6 flex items-center justify-center gap-3">
                    <Landmark size={43} className="text-museumGold" />

                    <div>
                        <h1 className="text-3xl font-bold text-museumGold">
                            MiniMuseum
                        </h1>
                        <p className="text-sm tracking-wider text-amber-100">
                            Explore • Discover • Learn
                        </p>
                    </div>
                </div>

                {/* Signup card */}
                <div className="rounded-2xl border border-amber-400/60
          bg-[#17120e]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-9">

                    <div className="mb-6 text-center">
                        <div className="mb-3 flex justify-center">
                            <Landmark
                                size={55}
                                className="text-museumGold"
                            />
                        </div>

                        <h2 className="text-3xl font-bold text-museumGold">
                            Create Your Account
                        </h2>

                        <p className="mt-2 text-sm text-gray-300">
                            Join MiniMuseum and start your journey
                            through the world's greatest collections.
                        </p>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-4">

                        {/* Full name */}
                        <div className="relative">
                            <User
                                size={19}
                                className="absolute left-4 top-1/2
                -translate-y-1/2 text-amber-300"
                            />

                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                autoComplete="name"
                                required
                                className="w-full rounded-lg border border-white/25
                bg-white/5 py-3 pl-12 pr-4 text-white
                outline-none placeholder:text-gray-400
                focus:border-amber-400 focus:ring-1
                focus:ring-amber-400"
                            />
                        </div>

                        {/* Email */}
                        <div className="relative">
                            <Mail
                                size={19}
                                className="absolute left-4 top-1/2
                -translate-y-1/2 text-amber-300"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                                className="w-full rounded-lg border border-white/25
                bg-white/5 py-3 pl-12 pr-4 text-white
                outline-none placeholder:text-gray-400
                focus:border-amber-400 focus:ring-1
                focus:ring-amber-400"
                            />
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2
                -translate-y-1/2 text-amber-300"
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                                className="w-full rounded-lg border border-white/25
                bg-white/5 py-3 pl-12 pr-12 text-white
                outline-none placeholder:text-gray-400
                focus:border-amber-400 focus:ring-1
                focus:ring-amber-400"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2
                -translate-y-1/2 text-gray-300"
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                            </button>
                        </div>

                        {/* Confirm password */}
                        <div className="relative">
                            <Lock
                                size={19}
                                className="absolute left-4 top-1/2
                -translate-y-1/2 text-amber-300"
                            />

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                placeholder="Confirm Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                autoComplete="new-password"
                                required
                                className="w-full rounded-lg border border-white/25
                bg-white/5 py-3 pl-12 pr-12 text-white
                outline-none placeholder:text-gray-400
                focus:border-amber-400 focus:ring-1
                focus:ring-amber-400"
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="absolute right-4 top-1/2
                -translate-y-1/2 text-gray-300"
                                aria-label="Toggle confirm password visibility"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={19} />
                                ) : (
                                    <Eye size={19} />
                                )}
                            </button>
                        </div>

                        {/* Error message */}
                        {error && (
                            <p className="rounded-lg bg-red-500/15 p-3
                text-sm text-red-300">
                                {error}
                            </p>
                        )}

                        {/* Success message */}
                        {success && (
                            <p className="rounded-lg bg-green-500/15 p-3
                text-sm text-green-300">
                                {success}
                            </p>
                        )}

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full items-center justify-center
              gap-2 rounded-lg bg-gradient-to-r
              from-amber-300 to-yellow-600 py-3.5
              font-bold text-black shadow-lg
              transition hover:brightness-110
              disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    Creating Account...
                                </>
                            ) : (
                                <>
                                    <User size={19} />
                                    Create Account
                                    <ArrowRight size={19} />
                                </>
                            )}
                        </button>

                    </form>

                    <div className="mt-6 text-center text-sm text-gray-300">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-bold text-amber-400
              hover:text-amber-200"
                        >
                            Login
                        </Link>
                    </div>

                </div>

                <p className="mt-5 text-center text-xs text-amber-100/80">
                    A Virtual Museum Beyond Imagination
                </p>

            </div>
        </div>
    );
}

export default Signup;
