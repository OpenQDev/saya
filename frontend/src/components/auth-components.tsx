import { SignIn, Waitlist } from "@clerk/clerk-react";

export function WaitlistPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <Waitlist />
      </div>
    </div>
  );
}

export function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <SignIn waitlistUrl="/waitlist" />
      </div>
    </div>
  );
}
