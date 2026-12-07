"use client";

// Opens the login dialog rendered by <LoginModal /> (id="login-dialog").
export default function LoginButton({ className = "", children = "সিস্টেম লগইন" }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => document.getElementById("login-dialog")?.showModal()}
    >
      {children}
    </button>
  );
}
