import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Users, Plus, LogIn, Copy, Crown, Flame, Zap, Trophy, X } from "lucide-react";
import {
  getMyGroups,
  createGroup,
  joinGroup,
  getGroupLeaderboard,
  leaveGroup,
} from "../services/groupService.js";
import { useAuth } from "../context/AuthContext.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Spinner from "../components/ui/Spinner.jsx";

export default function Groups() {
  const { user } = useAuth();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeGroup, setActiveGroup] = useState(null);
  const [leaderboard, setLeaderboard] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [busy, setBusy] = useState(false);

  const load = () => {
    setLoading(true);
    getMyGroups()
      .then((res) => {
        setGroups(res.groups);
        if (res.groups.length > 0 && !activeGroup) {
          openGroup(res.groups[0]);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openGroup = (group) => {
    setActiveGroup(group);
    getGroupLeaderboard(group._id).then((res) => setLeaderboard(res.leaderboard));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await createGroup({ name: groupName });
      toast.success("Group created!");
      setShowCreate(false);
      setGroupName("");
      setGroups((g) => [...g, res.group]);
      openGroup(res.group);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create group");
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await joinGroup(joinCode);
      toast.success(`Joined "${res.group.name}"!`);
      setShowJoin(false);
      setJoinCode("");
      load();
      openGroup(res.group);
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid invite code");
    } finally {
      setBusy(false);
    }
  };

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    toast.success("Invite code copied!");
  };

  const handleLeave = async (id) => {
    if (!confirm("Leave this group?")) return;
    try {
      await leaveGroup(id);
      toast.success("Left group");
      setActiveGroup(null);
      setLeaderboard(null);
      load();
    } catch {
      toast.error("Failed to leave group");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Compare With Friends</h1>
          <p className="text-text-secondary text-sm mt-1">
            Share a code to build a group and track a live leaderboard together.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button onClick={() => setShowJoin(true)} className="btn-secondary !px-4 !py-2.5 text-sm">
            <LogIn size={16} /> Join Group
          </button>
          <button onClick={() => setShowCreate(true)} className="btn-primary !px-4 !py-2.5 text-sm">
            <Plus size={16} /> Create Group
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size={24} />
        </div>
      ) : groups.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No groups yet"
          description="Create a group and share the invite code with friends, or join one using a code they shared with you."
          action={
            <div className="flex gap-2">
              <button onClick={() => setShowCreate(true)} className="btn-primary !px-4 !py-2 text-sm">
                Create Group
              </button>
              <button onClick={() => setShowJoin(true)} className="btn-secondary !px-4 !py-2 text-sm">
                Join Group
              </button>
            </div>
          }
        />
      ) : (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Group list */}
          <div className="space-y-3">
            {groups.map((g) => (
              <button
                key={g._id}
                onClick={() => openGroup(g)}
                className={`w-full text-left card p-4 transition-colors ${
                  activeGroup?._id === g._id ? "border-accent-cyan/50" : "card-hover"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-bold text-text-primary">{g.name}</p>
                  {g.owner?._id === user?._id && <Crown size={14} className="text-accent-lilac shrink-0" />}
                </div>
                <p className="text-xs text-text-secondary mt-1">{g.members?.length || 0} members</p>
              </button>
            ))}
          </div>

          {/* Leaderboard */}
          <div className="lg:col-span-2">
            {activeGroup && (
              <div className="card p-6">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-lg font-extrabold text-text-primary flex items-center gap-2">
                    <Trophy size={18} className="text-accent-cyan" /> {activeGroup.name}
                  </h2>
                  <button
                    onClick={() => handleLeave(activeGroup._id)}
                    className="text-xs text-red-400 hover:underline font-semibold"
                  >
                    Leave group
                  </button>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <p className="text-xs text-text-secondary">Invite code:</p>
                  <button
                    onClick={() => handleCopyCode(activeGroup.inviteCode)}
                    className="flex items-center gap-1.5 text-xs font-mono font-bold text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/30 rounded-full px-3 py-1 hover:bg-accent-cyan/20 transition-colors"
                  >
                    {activeGroup.inviteCode} <Copy size={11} />
                  </button>
                </div>

                {!leaderboard ? (
                  <div className="flex justify-center py-10">
                    <Spinner size={22} />
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {leaderboard.map((member, i) => (
                      <div
                        key={member.userId}
                        className={`flex items-center gap-4 p-4 rounded-xl border ${
                          i === 0 ? "border-accent-cyan/40 bg-accent-cyan/5" : "border-border bg-bg-surface"
                        }`}
                      >
                        <div className="h-8 w-8 rounded-full bg-bg-elevated border border-border flex items-center justify-center text-xs font-bold text-text-primary shrink-0">
                          {i === 0 ? <Trophy size={14} className="text-accent-cyan" /> : `#${i + 1}`}
                        </div>
                        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-accent-lilac to-accent-blue flex items-center justify-center text-xs font-bold text-bg shrink-0">
                          {member.name?.[0]?.toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-text-primary text-sm truncate">{member.name}</p>
                          <p className="text-xs text-text-secondary">{formatGoal(member.goal)}</p>
                        </div>
                        <div className="flex items-center gap-4 shrink-0">
                          <div className="text-center">
                            <p className="text-xs text-text-muted flex items-center gap-1 justify-center">
                              <Flame size={11} /> Streak
                            </p>
                            <p className="font-bold text-text-primary text-sm">{member.streak}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-text-muted">Workouts</p>
                            <p className="font-bold text-text-primary text-sm">{member.workoutsCompleted}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-text-muted flex items-center gap-1 justify-center">
                              <Zap size={11} /> kcal
                            </p>
                            <p className="font-bold text-accent-cyan text-sm">{member.totalCaloriesBurned}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Create Group Modal */}
      {showCreate && (
        <Modal onClose={() => setShowCreate(false)} title="Create a Group">
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="label">Group name</label>
              <input
                autoFocus
                required
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="input"
                placeholder="e.g. Gym Buddies"
              />
            </div>
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? <Spinner size={18} /> : "Create Group"}
            </button>
          </form>
        </Modal>
      )}

      {/* Join Group Modal */}
      {showJoin && (
        <Modal onClose={() => setShowJoin(false)} title="Join a Group">
          <form onSubmit={handleJoin} className="space-y-4">
            <div>
              <label className="label">Invite code</label>
              <input
                autoFocus
                required
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                className="input font-mono tracking-widest"
                placeholder="e.g. A1B2C3"
                maxLength={8}
              />
            </div>
            <button type="submit" disabled={busy} className="btn-primary w-full">
              {busy ? <Spinner size={18} /> : "Join Group"}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
      <div className="card w-full max-w-sm p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-text-muted hover:text-text-primary">
          <X size={18} />
        </button>
        <h2 className="text-lg font-extrabold text-text-primary mb-4">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function formatGoal(goal) {
  if (!goal) return "No goal set";
  return goal
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}
