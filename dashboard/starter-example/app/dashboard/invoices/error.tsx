// app/dashboard/invoices/error.tsx
'use client'; 
 
import { useEffect } from 'react';
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the intercepted system error to your terminal/browser console
    console.error('Captured Error Boundary Exception:', error);
  }, [error]);
 
  return (
    <main className="flex h-full flex-col items-center justify-center gap-4 py-10">
      <h2 className="text-center text-2xl font-bold text-gray-800">
        Something went wrong!
      </h2>
      <p className="text-sm text-gray-500 max-w-md text-center">
        An unexpected error occurred while processing this invoice request.
      </p>
      <button
        className="mt-2 rounded-md bg-blue-500 px-4 py-2 text-sm text-white transition-colors hover:bg-blue-400"
        onClick={() => reset()} // Attempts to clear out the error state and re-render
      >
        Try again
      </button>
    </main>
  );
}