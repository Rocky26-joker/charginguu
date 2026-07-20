import { useState, useEffect, useRef, useCallback } from "react";

/**
 * AuthForm
 * -----------------------------------------------------------------------
 * Login form + "Create account" flow that verifies the user via a
 * one-time password (OTP), sent to either their phone number or email.
 *
 * This is fully wired on the frontend: state machine, validation,
 * resend cooldown, auto-advancing OTP boxes, paste support, etc.
 *
 * The only thing it can't do in a sandbox is actually deliver an SMS or
 * email, since that requires a backend + a provider (Twilio, SES, ...).
 * Two integration points are marked below with TODO — swap the mock
 * functions for real API calls and everything else keeps working as-is.
 * -----------------------------------------------------------------------
 */

const RESEND_COOLDOWN = 30; // seconds
const OTP_LENGTH = 6;

// ---------------------------------------------------------------------
// TODO: replace these two functions with real network calls, e.g.
//
//   async function sendOtp(target, method) {
//     const res = await fetch("/api/otp/send", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ target, method }),
//     });
//     if (!res.ok) throw new Error("Could not send code");
//   }
//
//   async function verifyOtpRequest(target, code) {
//     const res = await fetch("/api/otp/verify", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ target, code }),
//     });
//     return res.ok;
//   }
//
// The mock versions below generate the code client-side purely so this
// component is demonstrable without a server attached.
// ---------------------------------------------------------------------
function mockGenerateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function mockSendOtp(target, method) {
  await new Promise((r) => setTimeout(r, 600)); // simulate network latency
  const code = mockGenerateCode();
  console.info(`[mock ${method} OTP] sent ${code} to ${target}`);
  return code;
}

async function mockVerifyOtp(enteredCode, actualCode) {
  await new Promise((r) => setTimeout(r, 400));
  return enteredCode === actualCode;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9]{7,15}$/;

export default function AuthForm() {
  const [view, setView] = useState("login"); // login | register

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {view === "login" ? (
          <LoginView onCreateAccount={() => setView("register")} />
        ) : (
          <RegisterView onBackToLogin={() => setView("login")} />
        )}
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------
// Login view (unchanged behavior, restyled to match)
// -----------------------------------------------------------------------
function LoginView({ onCreateAccount }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    // TODO: call your real login endpoint here.
    await new Promise((r) => setTimeout(r, 500));
    setSubmitting(false);
    setMessage({ type: "success", text: "Logged in (demo)." });
  };

  return (
    <>
      <h1 style={styles.heading}>Log in</h1>
      <form className="login-form" onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>
          Email address
          <input
            type="email"
            placeholder="you@example.com"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>
        <label style={styles.label}>
          Password
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>
        <button type="submit" className="button primary-btn" style={styles.primaryBtn} disabled={submitting}>
          {submitting ? "Logging in…" : "Log in"}
        </button>
        {message && (
          <p style={{ ...styles.helperText, color: message.type === "success" ? "#2E8B57" : "#C0392B" }}>
            {message.text}
          </p>
        )}
        <div className="login-footnote" style={styles.footnote}>
          <a href="#" style={styles.link}>Forgot password?</a>
          <a
            href="/register"
            style={styles.link}
            onClick={(e) => {
              e.preventDefault();
              onCreateAccount();
            }}
          >
            Create account
          </a>
        </div>
      </form>
    </>
  );
}

// -----------------------------------------------------------------------
// Register view — state machine: choose method -> enter details -> otp -> done
// -----------------------------------------------------------------------
function RegisterView({ onBackToLogin }) {
  const [step, setStep] = useState("choose"); // choose | details | otp | success
  const [method, setMethod] = useState(null); // "phone" | "email"
  const [target, setTarget] = useState(""); // the phone number or email entered
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  // OTP-specific state
  const [actualCode, setActualCode] = useState(null); // only exists client-side for the mock
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [otpError, setOtpError] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const inputsRef = useRef([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const selectMethod = (m) => {
    setMethod(m);
    setError("");
    setStep("details");
  };

  const validateDetails = () => {
    if (!name.trim()) return "Enter your name.";
    if (!password || password.length < 6) return "Password must be at least 6 characters.";
    if (method === "email" && !EMAIL_RE.test(target)) return "Enter a valid email address.";
    if (method === "phone" && !PHONE_RE.test(target)) return "Enter a valid phone number.";
    return "";
  };

  const sendCode = useCallback(async () => {
    setSending(true);
    setError("");
    try {
      const code = await mockSendOtp(target, method);
      setActualCode(code);
      setOtpDigits(Array(OTP_LENGTH).fill(""));
      setOtpError("");
      setCooldown(RESEND_COOLDOWN);
      setStep("otp");
      setTimeout(() => inputsRef.current[0]?.focus(), 50);
    } catch {
      setError("Could not send the code. Try again.");
    } finally {
      setSending(false);
    }
  }, [target, method]);

  const handleDetailsSubmit = async (e) => {
    e.preventDefault();
    const v = validateDetails();
    if (v) {
      setError(v);
      return;
    }
    await sendCode();
  };

  const handleResend = async () => {
    if (cooldown > 0 || sending) return;
    await sendCode();
  };

  const handleOtpChange = (index, value) => {
    const digit = value.replace(/[^0-9]/g, "").slice(-1);
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });
    if (digit && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const text = e.clipboardData.getData("text").replace(/[^0-9]/g, "");
    if (!text) return;
    e.preventDefault();
    const next = Array(OTP_LENGTH).fill("");
    text.slice(0, OTP_LENGTH).split("").forEach((d, i) => (next[i] = d));
    setOtpDigits(next);
    const lastIndex = Math.min(text.length, OTP_LENGTH) - 1;
    inputsRef.current[lastIndex >= 0 ? lastIndex : 0]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = otpDigits.join("");
    if (code.length < OTP_LENGTH) {
      setOtpError("Enter all 6 digits.");
      return;
    }
    setVerifying(true);
    setOtpError("");
    const ok = await mockVerifyOtp(code, actualCode);
    setVerifying(false);
    if (ok) {
      setStep("success");
    } else {
      setOtpError("That code is incorrect. Try again.");
    }
  };

  return (
    <>
      {step === "choose" && (
        <>
          <h1 style={styles.heading}>Create account</h1>
          <p style={styles.subtext}>Choose how you'd like to verify your account.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
            <button type="button" style={styles.optionBtn} onClick={() => selectMethod("phone")}>
              <span style={styles.optionTitle}>Verify by phone</span>
              <span style={styles.optionSub}>Get a code by SMS</span>
            </button>
            <button type="button" style={styles.optionBtn} onClick={() => selectMethod("email")}>
              <span style={styles.optionTitle}>Verify by email</span>
              <span style={styles.optionSub}>Get a code by email</span>
            </button>
          </div>
          <div style={{ marginTop: 24, textAlign: "center" }}>
            <a
              href="#"
              style={styles.link}
              onClick={(e) => {
                e.preventDefault();
                onBackToLogin();
              }}
            >
              Back to log in
            </a>
          </div>
        </>
      )}

      {step === "details" && (
        <>
          <h1 style={styles.heading}>Create account</h1>
          <p style={styles.subtext}>
            {method === "phone" ? "We'll text you a 6-digit code." : "We'll email you a 6-digit code."}
          </p>
          <form onSubmit={handleDetailsSubmit} style={styles.form}>
            <label style={styles.label}>
              Full name
              <input
                type="text"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              {method === "phone" ? "Phone number" : "Email address"}
              <input
                type={method === "phone" ? "tel" : "email"}
                placeholder={method === "phone" ? "+1 555 123 4567" : "you@example.com"}
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                required
                style={styles.input}
              />
            </label>
            <label style={styles.label}>
              Password
              <input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />
            </label>
            {error && <p style={{ ...styles.helperText, color: "#C0392B" }}>{error}</p>}
            <button type="submit" className="button primary-btn" style={styles.primaryBtn} disabled={sending}>
              {sending ? "Sending code…" : "Send verification code"}
            </button>
          </form>
          <div style={{ marginTop: 20, textAlign: "center" }}>
            <a
              href="#"
              style={styles.link}
              onClick={(e) => {
                e.preventDefault();
                setStep("choose");
              }}
            >
              Choose a different method
            </a>
          </div>
        </>
      )}

      {step === "otp" && (
        <>
          <h1 style={styles.heading}>Enter your code</h1>
          <p style={styles.subtext}>
            We sent a 6-digit code to <strong>{target}</strong>.
            {" "}
            <span style={{ opacity: 0.7 }}>(check your console — this is a demo, no real message was sent)</span>
          </p>
          <form onSubmit={handleVerify} style={styles.form}>
            <div style={styles.otpRow} onPaste={handleOtpPaste}>
              {otpDigits.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  style={styles.otpBox}
                />
              ))}
            </div>
            {otpError && <p style={{ ...styles.helperText, color: "#C0392B" }}>{otpError}</p>}
            <button type="submit" className="button primary-btn" style={styles.primaryBtn} disabled={verifying}>
              {verifying ? "Verifying…" : "Verify and create account"}
            </button>
          </form>
          <div style={{ marginTop: 20, textAlign: "center", display: "flex", flexDirection: "column", gap: 8 }}>
            <button
              type="button"
              onClick={handleResend}
              disabled={cooldown > 0 || sending}
              style={{ ...styles.linkBtn, opacity: cooldown > 0 ? 0.5 : 1 }}
            >
              {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
            </button>
            <a
              href="#"
              style={styles.link}
              onClick={(e) => {
                e.preventDefault();
                setStep("details");
              }}
            >
              Edit {method === "phone" ? "phone number" : "email address"}
            </a>
          </div>
        </>
      )}

      {step === "success" && (
        <>
          <h1 style={styles.heading}>You're verified</h1>
          <p style={styles.subtext}>
            Your account has been created and verified via {method === "phone" ? "SMS" : "email"}.
          </p>
          <button
            type="button"
            className="button primary-btn"
            style={{ ...styles.primaryBtn, marginTop: 20 }}
            onClick={onBackToLogin}
          >
            Go to log in
          </button>
        </>
      )}
    </>
  );
}

// -----------------------------------------------------------------------
// Inline styles (swap for your own CSS/Tailwind classes as needed —
// the existing className="login-form" / "button primary-btn" hooks
// are kept on the login form so your existing stylesheet still applies)
// -----------------------------------------------------------------------
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0B0E14",
    fontFamily: "Inter, system-ui, sans-serif",
    padding: 24,
  },
  card: {
    width: 380,
    maxWidth: "100%",
    background: "#131720",
    border: "1px solid #232838",
    borderRadius: 16,
    padding: "32px 28px",
    color: "#EDEFF3",
  },
  heading: { fontSize: 22, fontWeight: 600, margin: 0 },
  subtext: { fontSize: 14, color: "#8A93A6", marginTop: 8, lineHeight: 1.5 },
  form: { display: "flex", flexDirection: "column", gap: 16, marginTop: 20 },
  label: { display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#8A93A6" },
  input: {
    background: "#0F1219",
    border: "1px solid #232838",
    borderRadius: 8,
    padding: "10px 12px",
    color: "#EDEFF3",
    fontSize: 14,
    outline: "none",
  },
  primaryBtn: {
    marginTop: 4,
    padding: "11px 16px",
    borderRadius: 8,
    border: "none",
    background: "#5EEAD4",
    color: "#04342C",
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
  },
  optionBtn: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    alignItems: "flex-start",
    textAlign: "left",
    padding: "14px 16px",
    borderRadius: 10,
    border: "1px solid #232838",
    background: "#0F1219",
    cursor: "pointer",
  },
  optionTitle: { color: "#EDEFF3", fontWeight: 600, fontSize: 14 },
  optionSub: { color: "#8A93A6", fontSize: 12 },
  otpRow: { display: "flex", gap: 8, justifyContent: "space-between" },
  otpBox: {
    width: 44,
    height: 52,
    textAlign: "center",
    fontSize: 20,
    fontWeight: 600,
    borderRadius: 8,
    border: "1px solid #232838",
    background: "#0F1219",
    color: "#EDEFF3",
    outline: "none",
  },
  helperText: { fontSize: 13, margin: 0 },
  footnote: { display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 13 },
  link: { color: "#5EEAD4", textDecoration: "none" },
  linkBtn: {
    background: "none",
    border: "none",
    color: "#5EEAD4",
    fontSize: 13,
    cursor: "pointer",
    padding: 0,
  },
};