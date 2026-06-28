'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from "@/lib/auth-client";
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push('/login');
      return;
    }

    const role = session.user.role?.toUpperCase();

    // রোল অনুযায়ী সঠিক ড্যাশবোর্ডে রিডাইরেক্ট করুন
    if (role === 'ADMIN') {
      router.replace('/dashboard/admin');
    } else if (role === 'CREATOR') {
      router.replace('/dashboard/creator');
    } else {
      router.replace('/dashboard/user');
    }
  }, [session, isPending, router]);

  // রিডাইরেকশনের সময় একটি সুন্দর লোডার দেখান
  return (
    <div className="h-screen flex items-center justify-center bg-[#06090e]">
      <Loader2 className="animate-spin text-indigo-500" size={40} />
    </div>
  );
}