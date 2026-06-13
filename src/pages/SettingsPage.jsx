import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import PageHeader from "../components/common/PageHeader";
import FormGroup from "../components/common/FormGroup";
import Icon from "../components/ui/Icon";
import { getAvatarColor, getInitials } from "../utils/avatar";
import { USER_ROLES } from "../constants";

const SECTIONS = [
  { k: "profile", l: "Profile", icon: "user" },
  { k: "hospital", l: "Hospital Info", icon: "activity" },
  { k: "notifications", l: "Notifications", icon: "bell" },
  { k: "security", l: "Security", icon: "settings" },
];

function Toggle({ checked, onChange }) {
  return (
    <label className="tg">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="tgs" />
    </label>
  );
}

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const [section, setSection] = useState("profile");

  const [profile, setProfile] = useState({
    name: user?.name ?? "",
    email: user?.email ?? "",
    role: user?.role ?? "Admin",
    phone: "+91 98765 43210",
    dept: "Administration",
  });

  const [hospital, setHospital] = useState({
    name: "MediCare Hospital",
    address: "12, Health City, Hyderabad, Telangana – 500081",
    phone: "+91 40-2345-6789",
    email: "info@medicare.in",
    beds: "50",
    regNo: "AP-HOSP-2023-1042",
  });

  const [notifs, setNotifs] = useState({
    appointments: true,
    lowStock: true,
    billing: false,
    critical: true,
    daily: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: "30",
    auditLog: true,
  });

  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });

  const saveProfile = () => {
    toast("Profile Saved", "Your profile has been updated", "s");
  };

  const saveHospital = () => {
    toast("Hospital Info Saved", "Settings updated successfully", "s");
  };

  const changePw = () => {
    if (!pw.current) { toast("Error", "Enter current password", "e"); return; }
    if (pw.next.length < 6) { toast("Error", "New password must be at least 6 characters", "e"); return; }
    if (pw.next !== pw.confirm) { toast("Error", "Passwords do not match", "e"); return; }
    toast("Password Changed", "Your password has been updated", "s");
    setPw({ current: "", next: "", confirm: "" });
  };

  const setP = (k, v) => setProfile((f) => ({ ...f, [k]: v }));
  const setH = (k, v) => setHospital((f) => ({ ...f, [k]: v }));

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your account and system preferences" />

      <div className="setg">
        {/* Side nav */}
        <div className="snp">
          {SECTIONS.map((s) => (
            <button
              key={s.k}
              className={`sni${section === s.k ? " act" : ""}`}
              onClick={() => setSection(s.k)}
            >
              <Icon name={s.icon} size={15} />
              {s.l}
            </button>
          ))}
          <div style={{ borderTop: "1px solid var(--s100)", marginTop: 6, paddingTop: 6 }}>
            <button
              className="sni"
              style={{ color: "var(--r)" }}
              onClick={logout}
            >
              <Icon name="close" size={15} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="sp">
          {/* ── Profile ─────────────────────────────── */}
          {section === "profile" && (
            <>
              <h3>Profile Settings</h3>

              {/* Avatar header */}
              <div className="prh" style={{ marginBottom: 18 }}>
                <div
                  className="prav"
                  style={{ background: getAvatarColor(profile.name || "A") }}
                >
                  {getInitials(profile.name || "A")}
                </div>
                <div>
                  <div className="prn">{profile.name}</div>
                  <div className="prid">{profile.email}</div>
                  <div className="prtags">
                    <span className="prtag">{profile.role}</span>
                    <span className="prtag">{profile.dept}</span>
                  </div>
                </div>
              </div>

              <div className="fr">
                <FormGroup label="Full Name">
                  <input value={profile.name} onChange={(e) => setP("name", e.target.value)} />
                </FormGroup>
                <FormGroup label="Email">
                  <input type="email" value={profile.email} onChange={(e) => setP("email", e.target.value)} />
                </FormGroup>
              </div>
              <div className="fr">
                <FormGroup label="Role">
                  <select value={profile.role} onChange={(e) => setP("role", e.target.value)}>
                    {USER_ROLES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </FormGroup>
                <FormGroup label="Phone">
                  <input value={profile.phone} onChange={(e) => setP("phone", e.target.value)} />
                </FormGroup>
              </div>
              <FormGroup label="Department">
                <input value={profile.dept} onChange={(e) => setP("dept", e.target.value)} />
              </FormGroup>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button className="btn btn-p btn-sm" onClick={saveProfile}>
                  Save Profile
                </button>
              </div>
            </>
          )}

          {/* ── Hospital Info ────────────────────────── */}
          {section === "hospital" && (
            <>
              <h3>Hospital Information</h3>
              <FormGroup label="Hospital Name">
                <input value={hospital.name} onChange={(e) => setH("name", e.target.value)} />
              </FormGroup>
              <FormGroup label="Address">
                <textarea value={hospital.address} onChange={(e) => setH("address", e.target.value)} style={{ minHeight: 60 }} />
              </FormGroup>
              <div className="fr">
                <FormGroup label="Phone">
                  <input value={hospital.phone} onChange={(e) => setH("phone", e.target.value)} />
                </FormGroup>
                <FormGroup label="Email">
                  <input type="email" value={hospital.email} onChange={(e) => setH("email", e.target.value)} />
                </FormGroup>
              </div>
              <div className="fr">
                <FormGroup label="Total Beds">
                  <input type="number" value={hospital.beds} onChange={(e) => setH("beds", e.target.value)} min={1} />
                </FormGroup>
                <FormGroup label="Registration No.">
                  <input value={hospital.regNo} onChange={(e) => setH("regNo", e.target.value)} />
                </FormGroup>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 8 }}>
                <button className="btn btn-p btn-sm" onClick={saveHospital}>
                  Save Hospital Info
                </button>
              </div>
            </>
          )}

          {/* ── Notifications ────────────────────────── */}
          {section === "notifications" && (
            <>
              <h3>Notification Preferences</h3>
              {[
                { k: "appointments", l: "Appointment Reminders", d: "Get notified about upcoming appointments" },
                { k: "lowStock", l: "Low Stock Alerts", d: "Alert when pharmacy stock falls below minimum" },
                { k: "billing", l: "Billing Updates", d: "Notifications for new invoices and payments" },
                { k: "critical", l: "Critical Patient Alerts", d: "Immediate alerts for critical status changes" },
                { k: "daily", l: "Daily Summary Report", d: "Receive a daily summary email each morning" },
              ].map((n) => (
                <div className="tr" key={n.k}>
                  <div>
                    <div className="trl">{n.l}</div>
                    <div className="trd">{n.d}</div>
                  </div>
                  <Toggle
                    checked={notifs[n.k]}
                    onChange={(v) => setNotifs((prev) => ({ ...prev, [n.k]: v }))}
                  />
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 12 }}>
                <button
                  className="btn btn-p btn-sm"
                  onClick={() => toast("Preferences Saved", "Notification settings updated", "s")}
                >
                  Save Preferences
                </button>
              </div>
            </>
          )}

          {/* ── Security ─────────────────────────────── */}
          {section === "security" && (
            <>
              <h3>Security Settings</h3>

              {/* Toggles */}
              {[
                { k: "twoFactor", l: "Two-Factor Authentication", d: "Add an extra layer of security to your account" },
                { k: "auditLog", l: "Audit Log", d: "Track all administrative actions in the system" },
              ].map((s) => (
                <div className="tr" key={s.k}>
                  <div>
                    <div className="trl">{s.l}</div>
                    <div className="trd">{s.d}</div>
                  </div>
                  <Toggle
                    checked={security[s.k]}
                    onChange={(v) => setSecurity((prev) => ({ ...prev, [s.k]: v }))}
                  />
                </div>
              ))}

              <FormGroup label="Session Timeout (minutes)" error={null}>
                <select
                  value={security.sessionTimeout}
                  onChange={(e) => setSecurity((prev) => ({ ...prev, sessionTimeout: e.target.value }))}
                >
                  {["15", "30", "60", "120"].map((v) => (
                    <option key={v} value={v}>{v} minutes</option>
                  ))}
                </select>
              </FormGroup>

              {/* Change password */}
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--s100)" }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "var(--s800)", marginBottom: 12 }}>
                  Change Password
                </div>
                <FormGroup label="Current Password">
                  <input
                    type="password"
                    value={pw.current}
                    onChange={(e) => setPw((p) => ({ ...p, current: e.target.value }))}
                    placeholder="••••••••"
                  />
                </FormGroup>
                <div className="fr">
                  <FormGroup label="New Password">
                    <input
                      type="password"
                      value={pw.next}
                      onChange={(e) => setPw((p) => ({ ...p, next: e.target.value }))}
                      placeholder="Min 6 characters"
                    />
                  </FormGroup>
                  <FormGroup label="Confirm New Password">
                    <input
                      type="password"
                      value={pw.confirm}
                      onChange={(e) => setPw((p) => ({ ...p, confirm: e.target.value }))}
                      placeholder="Repeat password"
                    />
                  </FormGroup>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 8 }}>
                <button className="btn btn-o btn-sm" onClick={() => toast("Settings Saved", "Security preferences updated", "s")}>
                  Save Settings
                </button>
                <button className="btn btn-p btn-sm" onClick={changePw}>
                  Update Password
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
