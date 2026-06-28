'use client';

import { authClient } from "@/lib/auth-client";
import DashboardSidebar from "@/components/layout/Sidebar";
import { Loader2 } from "lucide-react";
import { useRouter } from 'next/navigation'; // useRouter যোগ করুন
import { useEffect } from 'react';

export default function DashboardLayout({ children }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter(); // রাউটার ইনিশিয়ালাইজ করুন

  // সেশন না থাকলে রিডাইরেক্ট (useEffect ব্যবহার করা নিরাপদ)
 useEffect(() => {
  if (session?.user) {
    const userRole = session.user.role; // 'Admin', 'Creator' বা 'User'

    // রোল অনুযায়ী রিডাইরেক্ট
    if (userRole === 'Admin') {
      router.push('/dashboard/admin'); // অ্যাডমিন অ্যানালিটিক্স পেজ
    } else if (userRole === 'Creator') {
      router.push('/dashboard/creator');
    } else {
      router.push('/dashboard/user');
    }
  }
}, [session]);

  if (isPending) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#06090e]">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  // যদি সেশন না থাকে, তবে কিছু রিটার্ন করার আগেই useEffect কাজ করবে
  if (!session) return null;

  const user = session.user;
  // নিশ্চিত করুন রোলটি যেন সবসময় UPPERCASE থাকে, এতে লজিক লিখতে সুবিধা হবে
  const role = user.role ? user.role.toUpperCase() : 'USER'; 

  return (
    <div className="flex h-screen bg-[#06090e]">
      <DashboardSidebar user={user} role={role} />
      
      <main className="flex-1 overflow-y-auto p-8 bg-[#06090e]">
        {children}
      </main>
    </div>
  );
}