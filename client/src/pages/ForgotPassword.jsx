import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Mail, ArrowRight } from "lucide-react";
import AuthLayout from "../layouts/AuthLayout.jsx";
import { forgotPassword } from "../services/authService.js";
import Spinner from "../components/ui/Spinner.jsx";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      toast.success(res.message || "Reset instructions sent");
      if (res.resetToken) {
        // Demo flow: no email service configured, so pass the token straight to the reset page
        navigate(`/reset-password?token=${encodeURIComponent(res.resetToken)}`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Reset your password" subtitle="Enter your email and we'll help you get back in.">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="label">Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              placeholder="you@example.com"
              className="input pl-10"
            />
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
          {loading ? <Spinner size={18} /> : <>Send reset link <ArrowRight size={16} /></>}
        </button>
      </form>
      <p className="text-center text-sm text-text-secondary mt-6">
        Remembered it?{" "}
        <Link to="/login" className="text-accent-cyan font-semibold hover:underline">
          Back to login
        </Link>
      </p>
    </AuthLayout>
  );
}
