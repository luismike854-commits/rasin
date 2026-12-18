"use client";

export function LogoutButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="text-sm font-semibold text-creme/60 hover:text-or"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        window.location.href = "/";
      }}
    >
      {label}
    </button>
  );
}
