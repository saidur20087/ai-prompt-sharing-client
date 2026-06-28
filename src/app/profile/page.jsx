"use client"; 
import { useRouter } from 'next/navigation';
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Avatar, Card } from "@heroui/react";
import UpdateUserModal from "@/components/UpdateUserModal";
import { Loader2, Mail, User, ShieldCheck, Crown } from "lucide-react";
import toast from 'react-hot-toast';


const ProfilePage = () => {
  const router = useRouter();
  const { data, isLoading } = authClient.useSession();
  const user = data?.user;

  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("payment");

 
  useEffect(() => {
    if (paymentStatus === "success" && user) {
      const upgradeUser = async () => {
        try {
          const response = await fetch("http://localhost:5000/api/payment-success", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              userId: user.id,
              email: user.email,
              amount: 9.99
            })
          });

          const data = await response.json();

          if (data.success) {
            
            if (typeof authClient?.refresh === "function") {
              await authClient.refresh();
            }
           
            window.location.href = "/profile";
          }
        } catch (error) {
          console.error("Error updating user role on client:", error);
        }
      };
      upgradeUser();
    }
  }, [paymentStatus, user]);


  const handleUpgradeToPro = async () => {
    try {
   
      toast.loading("Opening Premium Portal...", { id: "checkout" });

      if (!user?.email) {
        toast.error("Please login first to upgrade your account!", { id: "checkout" });
        return;
      }

      
      router.push('/dashboard/payment');

     
      toast.dismiss("checkout");
    } catch (error) {
      console.error("Navigation error:", error);
      toast.error("Something went wrong. Please try again.", { id: "checkout" });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-transparent">
        <Loader2 className="animate-spin text-indigo-500" size={32} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <p className="text-sm font-bold text-red-500 bg-red-500/10 px-4 py-2 rounded-xl border border-red-500/20">
          User not found. Please log in first.
        </p>
      </div>
    );
  }

  const userInitials = user.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <div className="min-h-[80vh] pt-24 pb-16 flex items-center justify-center px-6 bg-white dark:bg-[#0b0f19] transition-colors duration-300">

      <Card className="w-full max-w-md bg-white dark:bg-[#131926] border border-gray-200 dark:border-gray-800/80 rounded-2xl shadow-xl overflow-hidden relative">

        <div className="h-24 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-90" />

        <div className="flex flex-col items-center px-6 pb-8 relative">

          {/* 👤 HeroUI Avatar */}
          <div className="absolute -top-12 border-4 border-white dark:border-[#131926] rounded-full shadow-md bg-gray-200 dark:bg-[#0b0f19]">
            <Avatar
              src={user.image || undefined}
              name={userInitials}
              className="w-24 h-24 text-xl font-bold bg-indigo-500 text-white"
            />
          </div>

        
          <div className="text-center mt-14 w-full">
            <h2 className="text-xl font-black text-gray-900 dark:text-white tracking-tight flex items-center justify-center gap-1.5">
              {user.name}
              <ShieldCheck size={16} className="text-indigo-500" />
            </h2>

          
            <div className="mt-2 flex justify-center">
              {user.role === "pro" ? (
                <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm animate-pulse">
                  👑 PRO MEMBER
                </span>
              ) : (
                <span className="bg-gray-100 dark:bg-[#1d2639] text-gray-600 dark:text-gray-400 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border border-gray-200 dark:border-gray-800">
                  Free Account
                </span>
              )}
            </div>

           
            <div className="mt-4 space-y-2.5 max-w-xs mx-auto">
              <div className="flex items-center gap-2.5 px-3 py-2 bg-gray-50 dark:bg-[#0b0f19]/60 border border-gray-100 dark:border-gray-800/40 rounded-xl text-xs font-medium text-gray-600 dark:text-gray-400">
                <User size={14} className="text-gray-400" />
                <span className="truncate">ID: {user.id || "N/A"}</span>
              </div>

              <div className="flex items-center gap-2.5 px-3 py-2 bg-gray-50 dark:bg-[#0b0f19]/60 border border-gray-100 dark:border-gray-800/40 rounded-xl text-xs font-medium text-gray-600 dark:text-gray-400">
                <Mail size={14} className="text-gray-400" />
                <span className="truncate">{user.email}</span>
              </div>

              
              {user.role !== "pro" && (
                <button
                  onClick={handleUpgradeToPro}
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white font-black text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-amber-400/20"
                >
                  <Crown size={14} className="animate-pulse" /> Upgrade to Pro Account
                </button>
              )}
            </div>
          </div>

          
          <div className="mt-6 w-full border-t border-gray-100 dark:border-gray-800/60 pt-5 flex justify-center">
            <UpdateUserModal user={user} />
          </div>

        </div>
      </Card>

    </div>
  );
};

export default ProfilePage;