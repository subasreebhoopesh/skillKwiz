"use client";

import { useState } from "react";
import Image from "next/image";
import { Apple } from "lucide-react";

const field = "w-full bg-gray-200 text-gray-800 p-3 rounded-md";
const social = "h-10 w-10 flex items-center justify-center bg-white rounded-full font-bold";

export default function LoginSection() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState("");

  return (
    <section className="py-8 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          <div className="relative w-full md:w-1/2 min-h-[320px]">
            <Image src="/images/homepage/Carousel/Pick - Laptop.jpg" alt="Online assessment" fill className="object-contain p-4" />
          </div>

          <div className="w-full md:w-1/2 bg-[#00418d] p-8 text-white">
            <h2 className="text-xl font-bold mb-6">
              {isSignUp ? "Sign up for Skill Kwiz" : "Sign in to Skill Kwiz"}
            </h2>

            <form
              key={isSignUp ? "up" : "in"}
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                e.currentTarget.reset();
                setMessage(isSignUp ? "Your account has been created." : "You have signed in.");
              }}
            >
              {isSignUp && <input required placeholder="Name" className={field} />}
              <input required type="email" placeholder="Email" className={field} />
              <input required type="password" placeholder="Password" className={field} />

              {!isSignUp && (
                <div className="flex justify-between text-sm">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" /> Remember me
                  </label>
                  <button type="button" onClick={() => setMessage("A password reset link has been sent.")}>
                    Forget Password?
                  </button>
                </div>
              )}

              <button type="submit" className="w-full bg-[#f73e5d] p-3 rounded-md font-medium">
                {isSignUp ? "Sign Up" : "Sign In"}
              </button>
            </form>

            <p className="text-center text-sm mt-4 mb-2">— Or Login with —</p>
            <div className="flex justify-center gap-4">
              <button type="button" aria-label="Login with Google" className={`${social} text-red-500`} onClick={() => setMessage("Google login selected.")}>G</button>
              <button type="button" aria-label="Login with Apple" className={`${social} text-black`} onClick={() => setMessage("Apple login selected.")}>
                <Apple className="h-5 w-5" fill="currentColor" />
              </button>
            </div>

            <p className="text-center mt-4">
              {isSignUp ? "Already have an account? " : "New user? "}
              <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="underline font-bold">
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        </div>
      </div>

      {message && (
        <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-lg p-6 w-full max-w-sm text-center">
            <h2 className="text-2xl font-bold mb-2">Thank you!</h2>
            <p className="mb-4">{message}</p>
            <button onClick={() => setMessage("")} className="bg-[#335f92] text-white px-5 py-2 rounded">Close</button>
          </div>
        </div>
      )}
    </section>
  );
}