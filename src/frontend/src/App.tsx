import { Toaster } from "@/components/ui/sonner";
import { router } from "@/routes/router";
import { RouterProvider } from "@tanstack/react-router";

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors closeButton />
    </>
  );
}
