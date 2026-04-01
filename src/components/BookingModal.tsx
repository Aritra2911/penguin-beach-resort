"use client";

import { useEffect, useState } from "react";
import { MotionDiv } from "@/components/ui/Motion";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";

export function BookingModal({
  open,
  onClose,
  prefillRoom
}: {
  open: boolean;
  onClose: () => void;
  prefillRoom?: string;
}) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [room, setRoom] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setSuccess(null);
    setRoom(prefillRoom ?? "");
  }, [open, prefillRoom]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close booking modal"
        className="absolute inset-0 bg-slate-950/60"
        onClick={onClose}
      />
      <div className="absolute inset-0 grid place-items-center p-4">
        <MotionDiv
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.21, 0.8, 0.21, 1] }}
          className={cn(
            "w-full max-w-xl overflow-hidden rounded-3xl border border-white/20 bg-white/85 backdrop-blur-xl shadow-glow"
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Booking modal"
        >
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="[font-family:var(--font-poppins)] text-2xl font-semibold tracking-tight text-slate-900">
                  Booking Request
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Share your details and we’ll confirm availability.
                </p>
              </div>
              <button
  onClick={onClose}
  aria-label="Close"
  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 hover:bg-white hover:text-slate-900 transition cursor-pointer"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
</button>
            </div>

            <form
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
              onSubmit={async (e) => {
                e.preventDefault();
                setError(null);
                setSuccess(null);

                const trimmedName = name.trim();
                const trimmedPhone = phone.trim();

                if (!trimmedName || !trimmedPhone) {
                  setError("Please enter your name and phone number.");
                  return;
                }

                setSubmitting(true);
                try {
                  const res = await fetch("/api/booking", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      name: trimmedName,
                      phone: trimmedPhone,
                      room: room.trim(),
                      checkIn,
                      checkOut,
                      message: message.trim(),
                      source: "website-modal"
                    })
                  });

                  const data = (await res.json().catch(() => null)) as
                    | { ok: true; sent?: boolean }
                    | { ok: false; error?: string };

                  if (!res.ok || !data || data.ok !== true) {
                    setError(
                      (data && "error" in data && data.error) ||
                        "Something went wrong. Please try again."
                    );
                    return;
                  }

                  setSuccess(
                    "Request received. Our team will contact you shortly."
                  );
                  setTimeout(() => onClose(), 650);
                } catch {
                  setError("Network error. Please try again.");
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              <label className="grid gap-1">
                <span className="text-xs font-medium text-slate-700">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 rounded-xl border border-slate-200 bg-white/70 px-4 text-sm outline-none focus:ring-2 focus:ring-ocean-300"
                  placeholder="Your full name"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-xs font-medium text-slate-700">
                  Phone
                </span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-11 rounded-xl border border-slate-200 bg-white/70 px-4 text-sm outline-none focus:ring-2 focus:ring-ocean-300"
                  placeholder="+91..."
                />
              </label>
              <label className="grid gap-1 sm:col-span-2">
                <span className="text-xs font-medium text-slate-700">
                  Room preference
                </span>
                <input
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  className="h-11 rounded-xl border border-slate-200 bg-white/70 px-4 text-sm outline-none focus:ring-2 focus:ring-ocean-300"
                  placeholder="e.g., Oceania (Sea Adjoining)"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-xs font-medium text-slate-700">
                  Check-in
                </span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="h-11 rounded-xl border border-slate-200 bg-white/70 px-4 text-sm outline-none focus:ring-2 focus:ring-ocean-300"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-xs font-medium text-slate-700">
                  Check-out
                </span>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="h-11 rounded-xl border border-slate-200 bg-white/70 px-4 text-sm outline-none focus:ring-2 focus:ring-ocean-300"
                />
              </label>
              <label className="grid gap-1 sm:col-span-2">
                <span className="text-xs font-medium text-slate-700">
                  Message
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="resize-none rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ocean-300"
                  placeholder="Any special requests?"
                />
              </label>
              {error ? (
                <div className="sm:col-span-2 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              ) : null}
              {success ? (
                <div className="sm:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  {success}
                </div>
              ) : null}
              <div className="sm:col-span-2 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
                <Button variant="secondary" type="button" onClick={onClose}>
                  Cancel
                </Button>
                <Button variant="secondary"
                  className="cursor-pointer"
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? "Sending..." : "Request Booking"}
                </Button>
              </div>
            </form>
          </div>
        </MotionDiv>
      </div>
    </div>
  );
}

