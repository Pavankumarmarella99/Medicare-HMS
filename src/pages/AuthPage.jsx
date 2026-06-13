import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { lsGet, lsSet } from "../utils/storage";
import { validateLogin, validateSignup } from "../utils/validation";
import { LS_KEYS, DEMO_CREDENTIALS } from "../constants";
import Icon from "../components/ui/Icon";
import FormGroup from "../components/common/FormGroup";

export default function AuthPage() {
  const { login } = useAuth();
  const toast = useToast();
  const [mode, setMode] = useState("login");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ name: "", email: "", pw: "", remember: false });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleLogin = (e) => {
    e.preventDefault();
    const errs = validateLogin(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    setTimeout(() => {
      const users = lsGet(LS_KEYS.USERS, []);
      const found = users.find((u) => u.email === form.email && u.pw === form.pw);

      if (found) {
        login({ name: found.name, email: found.email, role: found.role });
        toast("Welcome back!", `Logged in as ${found.name}`, "s");
      } else if (form.email === DEMO_CREDENTIALS.email && form.pw === DEMO_CREDENTIALS.password) {
        login({ name: "Dr. Admin", email: form.email, role: "Admin" });
        toast("Welcome back!", "Logged in as Admin", "s");
      } else {
        toast("Login failed", "Invalid credentials", "e");
        setErrors({ email: "Invalid email or password" });
      }
      setLoading(false);
    }, 600);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const errs = validateSignup(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    setTimeout(() => {
      const users = lsGet(LS_KEYS.USERS, []);
      if (users.find((u) => u.email === form.email)) {
        toast("Email taken", "Use a different email", "e");
        setErrors({ email: "Email already registered" });
        setLoading(false);
        return;
      }
      const newUser = { name: form.name, email: form.email, pw: form.pw, role: "Receptionist" };
      lsSet(LS_KEYS.USERS, [...users, newUser]);
      login({ name: newUser.name, email: newUser.email, role: newUser.role });
      toast("Account created!", `Welcome, ${form.name}`, "s");
      setLoading(false);
    }, 700);
  };

  return (
    <div className="au-root">
      {/* Left panel */}
      <div className="au-left">
        <div className="au-brand">
          <div className="au-brand-ic">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div>
            <div className="au-brand-name">MediCare HMS</div>
            <div className="au-brand-tag">HOSPITAL MANAGEMENT SYSTEM</div>
          </div>
        </div>

        <div className="au-mid">
          <h2>Smarter Healthcare Management</h2>
          <p>
            Streamline patient care, appointments, billing and pharmacy operations
            in one integrated platform built for modern hospitals.
          </p>
        </div>

        <div className="au-stats">
          {[
            { n: "1,200+", l: "Patients" },
            { n: "48", l: "Doctors" },
            { n: "98%", l: "Uptime" },
          ].map((s) => (
            <div className="au-stat" key={s.l}>
              <div className="au-stat-n">{s.n}</div>
              <div className="au-stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="au-right">
        <div className="au-form">
          {mode === "login" ? (
            <>
              <h1>Welcome back</h1>
              <p className="sub">Sign in to your MediCare account</p>

              <form onSubmit={handleLogin}>
                <FormGroup label="Email Address" error={errors.email}>
                  <input
                    type="email"
                    className={errors.email ? "err" : ""}
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="doctor@medicare.in"
                  />
                </FormGroup>

                <FormGroup label="Password" error={errors.pw}>
                  <div className="pw-wr">
                    <input
                      type={showPw ? "text" : "password"}
                      className={errors.pw ? "err" : ""}
                      value={form.pw}
                      onChange={(e) => set("pw", e.target.value)}
                      placeholder="••••••••"
                    />
                    <button type="button" className="pw-btn" onClick={() => setShowPw((v) => !v)}>
                      <Icon name={showPw ? "eyeOff" : "eye"} size={15} />
                    </button>
                  </div>
                </FormGroup>

                <div className="row-ck">
                  <label>
                    <input
                      type="checkbox"
                      checked={form.remember}
                      onChange={(e) => set("remember", e.target.checked)}
                    />
                    Remember me
                  </label>
                  <button type="button" className="fgt">Forgot password?</button>
                </div>

                <button type="submit" className="btn btn-p btn-full" disabled={loading}>
                  {loading ? "Signing in…" : "Sign In"}
                </button>
              </form>

              <div className="hint-box">
                <strong>Demo:</strong> {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}
              </div>

              <div className="al">
                Don't have an account?{" "}
                <button onClick={() => { setMode("signup"); setErrors({}); }}>
                  Create account
                </button>
              </div>
            </>
          ) : (
            <>
              <h1>Create Account</h1>
              <p className="sub">Join MediCare HMS today</p>

              <form onSubmit={handleSignup}>
                <FormGroup label="Full Name" error={errors.name}>
                  <input
                    className={errors.name ? "err" : ""}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Dr. Priya Sharma"
                  />
                </FormGroup>

                <FormGroup label="Email Address" error={errors.email}>
                  <input
                    type="email"
                    className={errors.email ? "err" : ""}
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="doctor@medicare.in"
                  />
                </FormGroup>

                <FormGroup label="Password" error={errors.pw}>
                  <div className="pw-wr">
                    <input
                      type={showPw ? "text" : "password"}
                      className={errors.pw ? "err" : ""}
                      value={form.pw}
                      onChange={(e) => set("pw", e.target.value)}
                      placeholder="Min 6 characters"
                    />
                    <button type="button" className="pw-btn" onClick={() => setShowPw((v) => !v)}>
                      <Icon name={showPw ? "eyeOff" : "eye"} size={15} />
                    </button>
                  </div>
                </FormGroup>

                <button type="submit" className="btn btn-p btn-full" disabled={loading}>
                  {loading ? "Creating…" : "Create Account"}
                </button>
              </form>

              <div className="al">
                Already have an account?{" "}
                <button onClick={() => { setMode("login"); setErrors({}); }}>
                  Sign in
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
