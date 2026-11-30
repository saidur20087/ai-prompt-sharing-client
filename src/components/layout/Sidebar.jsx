'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // পাথ চেক করার জন্য
import { User, BookOpen, Bookmark, MessageSquare, PlusCircle, LayoutDashboard, Users, CreditCard, AlertCircle } from 'lucide-react';

export default function Sidebar({ user, role }) {
  const pathname = usePathname(); // বর্তমান পেজ পাথ চেক করার জন্য

  // রোলকে বড় হাতের অক্ষরে নিশ্চিত করুন যাতে ভুল না হয়
  const currentRole = role?.toUpperCase() || 'USER';

  const menuConfig = {
    ADMIN: [
      { name: 'Admin Analytics', icon: <LayoutDashboard size={18} />, href: '/dashboard/admin' },
      { name: 'All Users', icon: <Users size={18} />, href: '/dashboard/admin/users' },
      { name: 'All Prompts', icon: <BookOpen size={18} />, href: '/dashboard/admin/prompts' },
      { name: 'All Payments', icon: <CreditCard size={18} />, href: '/dashboard/admin/payments' },
      { name: 'Reported Prompts', icon: <AlertCircle size={18} />, href: '/dashboard/admin/reports' },
    ],
    CREATOR: [
      { name: 'My Profile', icon: <User size={18} />, href: '/dashboard' },
      { name: 'Creator Home', icon: <LayoutDashboard size={18} />, href: '/dashboard/creator' },
      { name: 'Add Prompt', icon: <PlusCircle size={18} />, href: '/dashboard/creator/add' },
      { name: 'My Prompts', icon: <BookOpen size={18} />, href: '/dashboard/creator/my-prompts' },
    ],
    USER: [
      { name: 'My Profile', icon: <User size={18} />, href: '/dashboard' },
      { name: 'My Prompts', icon: <BookOpen size={18} />, href: '/dashboard/my-prompts' },
      { name: 'Saved Prompts', icon: <Bookmark size={18} />, href: '/dashboard/saved' },
      { name: 'My Reviews', icon: <MessageSquare size={18} />, href: '/dashboard/reviews' },
    ]
  };

  const activeMenus = menuConfig[currentRole] || menuConfig.USER;

  return (
    <div className="w-64 bg-[#0b0f17] border-r border-gray-800 flex flex-col h-screen p-6">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-white font-bold text-xl tracking-tight">AIverse</h1>
        {user?.subscription === 'Premium' && (
          <span className="text-[9px] bg-teal-500/10 text-teal-400 px-2 py-0.5 rounded border border-teal-500/20 uppercase">PRO</span>
        )}
      </div>

      <div className="bg-[#121824] p-4 rounded-xl border border-gray-800 mb-8">
        <div className="flex items-center gap-3">
          <img src={user?.image || "/avatar-placeholder.png"} className="w-10 h-10 rounded-full border border-gray-700" alt="avatar" />
          <div>
            <p className="text-sm font-bold text-white truncate max-w-[120px]">{user?.name}</p>
            <p className="text-[10px] text-gray-500 uppercase font-semibold">{currentRole}</p>
          </div>
        </div>
      </div>

      <nav className="space-y-1">
        {activeMenus.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm ${
                isActive ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-600/20' : 'text-gray-400 hover:bg-[#1a202e] hover:text-white'
              }`}
            >
              {item.icon} {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}