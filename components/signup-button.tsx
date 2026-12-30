"use client";

import { useState } from "react";

export default function SignupButton() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)} className="bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium">
        Sign Up
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-lg p-6 w-full max-w-sm text-center">
            {done ? (
              <>
                <h2 className="text-2xl font-bold mb-2">Thank you!</h2>
                <p className="mb-4">Your signup was received.</p>
              </>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDone(true); }} className="space-y-3">
                <h2 className="text-2xl font-bold">Sign Up</h2>
                <input required placeholder="Name" className="w-full border rounded px-3 py-2" />
                <input required type="email" placeholder="Email" className="w-full border rounded px-3 py-2" />
                <input required type="password" minLength={6} placeholder="Password" className="w-full border rounded px-3 py-2" />
                <button type="submit" className="w-full bg-[#f73e5d] text-white py-2 rounded">Create account</button>
              </form>
            )}
            <button onClick={() => { setOpen(false); setDone(false); }} className="mt-3 underline">Close</button>
          </div>
        </div>
      )}
    </>
  );
}