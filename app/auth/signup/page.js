"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (res.ok) router.push("/auth/login");
    else alert(data.message);
  };

  return (
    <div className="max-w-md mx-auto p-6 shadow-lg rounded-md mt-10">
      <h2 className="text-2xl font-bold mb-4">Signup</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required className="p-2 border rounded"/>
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required className="p-2 border rounded"/>
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required className="p-2 border rounded"/>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Create Account</button>
      </form>
      <p className="mt-3 text-sm">Already have an account? <Link href="/auth/login" className="text-blue-600">Login</Link></p>
    </div>
  );
}
