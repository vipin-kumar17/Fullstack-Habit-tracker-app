"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await signIn("credentials", { ...form, redirect: false });
    if (res.ok) router.push("/dashboard");
    else alert("Invalid credentials");
  };

  return (
    <div className="max-w-md mx-auto p-6 shadow-lg rounded-md mt-10">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required className="p-2 border rounded"/>
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required className="p-2 border rounded"/>
        <button type="submit" className="bg-green-500 text-white p-2 rounded">Login</button>
      </form>
      <p className="mt-3 text-sm">Don't have an account? <Link href="/auth/signup" className="text-blue-600">Signup</Link></p>
    </div>
  );
}
