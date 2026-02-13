"use client";

import { useState, useEffect } from "react";
import api from "../../lib/api";
import { useRouter } from "next/navigation";
import { useFlashMessage } from "@/app/Components/Alert/FlashMessage";
import { useAuth } from "@/app/lib/auth/AuthProvider";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { showMessage } = useFlashMessage();
  const { isAuthenticated } = useAuth();


  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push("/dashboard");
    }
  }, [loading, isAuthenticated, router]);

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/register", form);
      showMessage("Registered successfully!", "success");
      router.push("/login");
    } catch (err: any) {
      setError(err.response?.data?.message || "Registration failed");
      showMessage("Registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-900 px-4'>
      <div className='w-full max-w-md bg-black rounded-2xl shadow-lg p-8'>
        <h1 className='text-3xl font-bold text-white text-center mb-6'>
          Create Your Account
        </h1>

        <div className='flex flex-col gap-4'>
          <input
            type='text'
            placeholder='Name'
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className='px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary'
          />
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
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        <p className='text-gray-400 text-sm text-center mt-6'>
          Already have an account?{" "}
          <a href='/home/login' className='text-primary hover:underline'>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
