"use client";

import { useEffect, useState } from "react";
import api from "../../lib/api";
import { useRouter } from "next/navigation";
import { useFlashMessage } from "@/app/Components/Alert/FlashMessage";
import { useAuth } from "@/app/lib/auth/AuthProvider";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { showMessage } = useFlashMessage();

  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push("/dashboard");
    }
  }, [loading, isAuthenticated, router]);

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", form);
      const token = res.data.access_token;
      const user = res.data.user; // make sure your API returns user info
      login(user, token);

      localStorage.setItem("token", token);
      showMessage("Login Successful", "success");
      router.push("/dashboard");
    } catch (err: any) {
      console.log(err.response, "response");
      showMessage(err.response?.data?.message, "error");
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-900 px-4'>
      <div className='w-full max-w-md bg-black rounded-2xl shadow-lg p-8'>
        <h1 className='text-3xl font-bold text-white text-center mb-6'>
          Login to Softhood
        </h1>

        <div className='flex flex-col gap-4'>
          <input
            type='email'
            placeholder='Email'
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className='px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary'
          />
          <input
            type='password'
            placeholder='Password'
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className='px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary'
          />
          <button
            onClick={submit}
            disabled={loading}
            className='mt-4 w-full bg-gray-500 text-black font-semibold py-3 rounded-lg hover:bg-gray-300 transition disabled:opacity-50'
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>

        <p className='text-gray-400 text-sm text-center mt-6'>
          Don't have an account?{" "}
          <a href='/home/register' className='text-primary hover:underline'>
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
