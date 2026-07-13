import { useState } from "react";
import toast from "react-hot-toast";
import { User, Copy, Lock, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { updateProfile, changePassword, deleteAccount } from "../services/profileService.js";
import Spinner from "../components/ui/Spinner.jsx";
import { useNavigate } from "react-router-dom";

const goals = ["muscle_gain", "fat_loss", "endurance", "strength", "general_fitness"];
const experiences = ["beginner", "intermediate", "advanced"];

export default function Profile() {
  const { user, updateUserLocal, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || "",
    age: user?.age || "",
    height: user?.height || "",
    weight: user?.weight || "",
    goal: user?.goal || "",
    experience: user?.experience || "",
  });
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [saving, setSaving] = useState(false);
  const [changingPw, setChangingPw] = useState(false);

  const onSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateProfile(form);
      updateUserLocal(res.user);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const onChangePassword = async (e) => {
    e.preventDefault();
    setChangingPw(true);
    try {
      await changePassword(pwForm);
      toast.success("Password changed");
      setPwForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to change password");
    } finally {
      setChangingPw(false);
    }
  };

  const onDeleteAccount = async () => {
    if (!confirm("This will permanently delete your account. Continue?")) return;
    try {
      await deleteAccount();
      toast.success("Account deleted");
      logout();
      navigate("/");
    } catch {
      toast.error("Failed to delete account");
    }
  };

  const copyFriendCode = () => {
    navigator.clipboard.writeText(user?.friendCode || "");
    toast.success("Friend code copied");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary">Profile</h1>
        <p className="text-text-secondary text-sm mt-1">Manage your personal details and stats.</p>
      </div>

      <div className="card p-6 flex items-center gap-4">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-accent-lilac to-accent-blue flex items-center justify-center text-xl font-bold text-bg shrink-0">
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-text-primary">{user?.name}</p>
          <p className="text-sm text-text-secondary">{user?.email}</p>
        </div>
        <button
          onClick={copyFriendCode}
          className="btn-secondary !px-3 !py-2 text-xs font-mono shrink-0"
          title="Share this code so friends can find you"
        >
          {user?.friendCode} <Copy size={12} />
        </button>
      </div>

      <form onSubmit={onSaveProfile} className="card p-6 space-y-4">
        <h2 className="section-title">
          <User size={14} /> Edit Profile
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Full name</label>
            <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input" />
          </div>
          <div>
            <label className="label">Age</label>
            <input
              type="number"
              value={form.age}
              onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
              className="input"
            />
          </div>
          <div>
            <label className="label">Height (cm)</label>
            <input
              type="number"
              value={form.height}
              onChange={(e) => setForm((f) => ({ ...f, height: e.target.value }))}
              className="input"
            />
          </div>
          <div>
            <label className="label">Weight (kg)</label>
            <input
              type="number"
              value={form.weight}
              onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
              className="input"
            />
          </div>
          <div>
            <label className="label">Goal</label>
            <select value={form.goal} onChange={(e) => setForm((f) => ({ ...f, goal: e.target.value }))} className="input">
              <option value="">Select a goal</option>
              {goals.map((g) => (
                <option key={g} value={g}>{g.replace("_", " ")}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Experience</label>
            <select
              value={form.experience}
              onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))}
              className="input"
            >
              <option value="">Select level</option>
              {experiences.map((e) => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
          </div>
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? <Spinner size={18} /> : "Save Changes"}
        </button>
      </form>

      <form onSubmit={onChangePassword} className="card p-6 space-y-4">
        <h2 className="section-title">
          <Lock size={14} /> Change Password
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Current password</label>
            <input
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))}
              className="input"
            />
          </div>
          <div>
            <label className="label">New password</label>
            <input
              type="password"
              required
              minLength={6}
              value={pwForm.newPassword}
              onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))}
              className="input"
            />
          </div>
        </div>
        <button type="submit" disabled={changingPw} className="btn-secondary">
          {changingPw ? <Spinner size={18} /> : "Update Password"}
        </button>
      </form>

      <div className="card p-6 border-red-500/20">
        <h2 className="section-title mb-3 !text-red-400">
          <Trash2 size={14} /> Danger Zone
        </h2>
        <p className="text-sm text-text-secondary mb-4">
          Deleting your account permanently removes all your workout plans and progress data.
        </p>
        <button
          onClick={onDeleteAccount}
          className="px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 text-sm font-semibold hover:bg-red-500/10 transition-colors"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}
