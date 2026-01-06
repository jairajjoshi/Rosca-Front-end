import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";
import { useAuth } from "../context/AuthContext";
import "../App.css";

export default function Dashboard() {
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    const { data, error } = await supabase
      .from("profiles")
      .select("full_name, avatar_url")
      .eq("id", user.id)
      .single();

    if (!error) {
      setProfile(data);
      setName(data.full_name || "");
    }
  };

  // 🔹 Update name only
  const saveName = async () => {
    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({ full_name: name })
      .eq("id", user.id);

    if (!error) {
      setProfile({ ...profile, full_name: name });
      setEditing(false);
    }

    setSaving(false);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p className="subtitle">Welcome back 👋</p>

      {/* Profile Card */}
      <div className="card">
        {/* Avatar (read-only) */}
        <div className="avatar-row">
          <img
            src={
              profile?.avatar_url ||
              `https://ui-avatars.com/api/?name=${user.email}`
            }
            className="avatar-img"
            alt="avatar"
          />
        </div>

        <h2>Profile</h2>

        <p className="label">Email</p>
        <p>{user.email}</p>

        <p className="label">Name</p>

        {!editing ? (
          <div className="name-row">
            <p>{profile?.full_name || "Not set"}</p>
            <button className="link-btn" onClick={() => setEditing(true)}>
              Edit
            </button>
          </div>
        ) : (
          <div className="edit-row">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
            />
            <button onClick={saveName} disabled={saving}>
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="card">
        <h2>Stats</h2>
        <p>Groups Joined: 0</p>
        <p>Total Contribution: ₹0</p>
      </div>

      {/* Logout */}
      <div className="card">
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
