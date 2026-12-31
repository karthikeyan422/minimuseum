
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Landmark,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { supabase } from "../lib/Supabase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      if (data.session) {
        navigate("/home", { replace: true });
      }
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: window.location.origin + "/reset-password",
        }
      );

      if (error) throw error;

      setMessage("Password reset link sent! Check your email.");
    } catch (err) {
      setError(err.message || "Unable to send reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center
      bg-cover bg-center bg-fixed px-4 py-10"
      style={{
        backgroundImage: "url('/images/museum-bg.png')",
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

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

        {/* Login card */}
        <div className="rounded-2xl border border-amber-400/60
          bg-[#17120e]/90 p-7 shadow-2xl backdrop-blur-xl sm:p-9">

          <div className="mb-7 text-center">
            <Landmark
              size={55}
              className="mx-auto mb-3 text-museumGold"
            />

            <h2 className="text-3xl font-bold text-museumGold">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm text-gray-300">
              Enter the world of extraordinary discoveries.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2
                -translate-y-1/2 text-amber-300"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full rounded-lg border border-white/25
                bg-white/5 py-3.5 pl-12 pr-4 text-white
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
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-white/25
                bg-white/5 py-3.5 pl-12 pr-12 text-white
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
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {/* Remember and Forgot password */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

              <label className="flex cursor-pointer items-center gap-2
                text-gray-300">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-amber-400"
                />
                Remember me
              </label>

              <button
                type="button"
                onClick={handleForgotPassword}
                disabled={loading}
                className="font-semibold text-amber-400
                hover:text-amber-200"
              >
                Forgot Password?
              </button>
            </div>

            {/* Messages */}
            {error && (
              <p className="rounded-lg bg-red-500/15 p-3
                text-sm text-red-300">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-green-500/15 p-3
                text-sm text-green-300">
                {message}
              </p>
            )}

            {/* Login button */}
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
                  Logging in...
                </>
              ) : (
                <>
                  Login
                  <ArrowRight size={19} />
                </>
              )}
            </button>

          </form>

          <div className="mt-7 text-center text-sm text-gray-300">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-bold text-amber-400
              hover:text-amber-200"
            >
              Sign Up
            </Link>
          </div>

        </div>

        <p className="mt-5 text-center text-xs text-amber-100/80">
          Your Journey of Discovery Begins Here
        </p>

      </div>
    </div>
  );
}

export default Login;
