import { Suspense } from "react";
import { QueryProvider, RouterProvider } from "./app/providers";

export default function App() {
  return (
    <QueryProvider>
      <Suspense fallback={<div className="p-8">Loading...</div>}>
        <RouterProvider />
      </Suspense>
    </QueryProvider>
  );
}
