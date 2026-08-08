import React, { useState } from "react";
import { Sparkles, ShieldCheck, Lock, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

export function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@savi.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await login(email, password);
    setLoading(false);
    if (!res.success) {
      setError(res.message || "Invalid login credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 relative overflow-hidden">
      {/* Dynamic ambient blur spots */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md glass-panel rounded-3xl p-8 shadow-2xl border border-slate-800 space-y-6">
        {/* Logo Branding */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-500 to-orange-500 flex items-center justify-center mx-auto shadow-xl shadow-amber-500/20 text-slate-950 font-black text-3xl font-serif">
            S
          </div>
          <h1 className="text-2xl font-extrabold font-serif text-slate-100 tracking-tight flex items-center justify-center gap-2">
            SAVI ONLINE <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
          </h1>
          <p className="text-xs text-slate-400">Enterprise Control Panel & Management</p>
        </div>

        {/* Demo Quick Logins */}
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
          <p className="font-bold text-amber-400 uppercase tracking-wider text-[10px]">Select Role Demo Login:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => { setEmail("admin@savi.com"); setPassword("admin123"); }}
              className={`p-2 rounded-xl border text-left transition-colors ${email === "admin@savi.com" ? "bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold" : "bg-slate-800/60 border-slate-700/60 text-slate-300"}`}
            >
              👑 Admin Role
            </button>
            <button
              onClick={() => { setEmail("manager@savi.com"); setPassword("manager123"); }}
              className={`p-2 rounded-xl border text-left transition-colors ${email === "manager@savi.com" ? "bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold" : "bg-slate-800/60 border-slate-700/60 text-slate-300"}`}
            >
              💼 Manager Role
            </button>
            <button
              onClick={() => { setEmail("staff@savi.com"); setPassword("staff123"); }}
              className={`p-2 rounded-xl border text-left transition-colors ${email === "staff@savi.com" ? "bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold" : "bg-slate-800/60 border-slate-700/60 text-slate-300"}`}
            >
              📦 Staff Role
            </button>
            <button
              onClick={() => { setEmail("support@savi.com"); setPassword("support123"); }}
              className={`p-2 rounded-xl border text-left transition-colors ${email === "support@savi.com" ? "bg-amber-500/20 border-amber-500/40 text-amber-300 font-bold" : "bg-slate-800/60 border-slate-700/60 text-slate-300"}`}
            >
              🎧 Support Role
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Work Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="admin@savi.com"
          />

          <Input
            label="Account Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
          />

          {error && <p className="text-xs text-rose-400 text-center">{error}</p>}

          <Button type="submit" variant="primary" className="w-full py-3" disabled={loading}>
            {loading ? "Authenticating JWT..." : (
              <span className="flex items-center gap-2">
                Sign In to Admin Portal <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </Button>
        </form>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 pt-2 border-t border-slate-800">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>256-Bit Encrypted JWT & Role Enforcement</span>
        </div>
      </div>
    </div>
  );
}
