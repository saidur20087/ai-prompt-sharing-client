'use client';

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { User, Mail, Link2, Lock, ArrowRight, Loader2 } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { FaGoogle } from "react-icons/fa";

const SignUpPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const role = searchParams.get("role") || "USER"; 
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", photoUrl: "", password: "" });

  // রেজিস্ট্রেশন বা Google Login এর পর রোল সিঙ্ক করার ফাংশন
  const syncRoleToDatabase = async (email, userRole) => {
    try {
      await fetch("http://localhost:5000/api/user/update-role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role: userRole })
      });
    } catch (err) {
      console.error("Role sync failed", err);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (formData.password.length < 6) { 
        toast.error("Password must be at least 6 characters."); 
        return; 
    }

    try {
      setLoading(true);
      const { data, error: authError } = await authClient.signUp.email({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        image: formData.photoUrl,
        // কিছু লাইব্রেরি additionalData নেয়, কিছু নেয় না। তাই নিচে আলাদাভাবে সিঙ্ক করছি।
        additionalData: { role } 
      });

      if (authError) {
        toast.error(authError.message || "Signup failed");
        return;
      }

      await syncRoleToDatabase(formData.email, role);
      toast.success(`Account created as ${role}!`);
      router.push("/dashboard"); 
    } catch (err) {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  // Google Login এর সময় রোল হ্যান্ডলিং
  const handleGoogleSignup = async () => {
    await authClient.signIn.social({ 
      provider: "google",
      callbackURL: `/dashboard?role=${role}` // রিডাইরেক্টের সময় রোল পাস করছি
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#06090e] p-6 text-gray-100">
      <Toaster position="top-center" />

      <div className="w-full max-w-lg bg-[#0b0f17] border border-gray-800 p-8 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-white">Create {role} Account</h2>
          <p className="text-xs text-gray-400 mt-2">Join as {role} and start crafting prompts</p>
        </div>

        <button
          onClick={handleGoogleSignup}
          className="w-full flex items-center justify-center gap-3 py-3 border border-gray-800 rounded-xl bg-[#131926] hover:bg-gray-800 text-sm font-bold transition"
        >
          <FaGoogle size={18} className="text-red-500" />
          Continue with Google
        </button>

        {/* বাকি সব আগের মতোই... */}
        <div className="flex items-center my-6">
          <div className="flex-1 border-t border-gray-800"></div>
          <span className="px-3 text-[10px] text-gray-500 uppercase font-bold">or email</span>
          <div className="flex-1 border-t border-gray-800"></div>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
            <InputField icon={<User size={16}/>} label="Full Name" type="text" placeholder="John Doe" onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            <InputField icon={<Mail size={16}/>} label="Email" type="email" placeholder="name@example.com" onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            <InputField icon={<Link2 size={16}/>} label="Photo URL" type="url" placeholder="https://..." onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })} />
            <InputField icon={<Lock size={16}/>} label="Password" type="password" placeholder="••••••••" onChange={(e) => setFormData({ ...formData, password: e.target.value })} />

            <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 py-3 mt-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-sm hover:opacity-90 transition">
              {loading ? <Loader2 className="animate-spin" size={18}/> : <>Register as {role} <ArrowRight size={16} /></>}
            </button>
        </form>
      </div>
    </div>
  );
};

// InputField কম্পোনেন্টটি আগের মতোই থাকবে...
function InputField({ icon, label, ...props }) {
    return (
      <div>
        <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">{label}</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">{icon}</span>
          <input {...props} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-800 bg-[#121824] focus:outline-none focus:border-indigo-500 text-xs text-white" />
        </div>
      </div>
    );
  }

export default SignUpPage;