import { Crown, Sparkles, Zap, ShieldCheck } from 'lucide-react';

export default function ProDashboard() {
  return (
    <div className="p-8 text-white min-h-screen">
      {/* হেডার */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          Pro Workspace <Crown className="text-amber-500" />
        </h1>
        <p className="text-gray-400 mt-2">Welcome back, Pro member! You have access to all premium tools.</p>
      </div>

      {/* প্রিমিয়াম ফিচার কার্ডস */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="p-6 bg-gray-900 border border-amber-500/30 rounded-2xl hover:border-amber-500 transition">
          <Sparkles className="text-amber-500 mb-4" size={32} />
          <h3 className="font-bold text-lg">AI Power Mode</h3>
          <p className="text-sm text-gray-400 mt-2">Generate high-quality prompts with advanced parameters.</p>
        </div>

        <div className="p-6 bg-gray-900 border border-gray-800 rounded-2xl hover:border-indigo-500 transition">
          <Zap className="text-indigo-500 mb-4" size={32} />
          <h3 className="font-bold text-lg">Fast Execution</h3>
          <p className="text-sm text-gray-400 mt-2">Enjoy priority server access for all your requests.</p>
        </div>

        <div className="p-6 bg-gray-900 border border-gray-800 rounded-2xl hover:border-green-500 transition">
          <ShieldCheck className="text-green-500 mb-4" size={32} />
          <h3 className="font-bold text-lg">Advanced Analytics</h3>
          <p className="text-sm text-gray-400 mt-2">Track all your prompt performance in real-time.</p>
        </div>
      </div>

      {/* প্রো কন্টেন্ট এরিয়া */}
      <div className="mt-8 p-8 bg-[#0b0f19] border border-gray-800 rounded-2xl">
        <h2 className="text-xl font-bold mb-4">Your Recent Pro Activity</h2>
        <div className="text-gray-500 italic">No recent activity found. Start creating your first pro prompt!</div>
      </div>
    </div>
  );
}