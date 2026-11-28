"use client";
import { ToastContainer } from "react-toastify";
import { useTheme } from "@/components/ThemeProvider";

export default function AppToaster() {
  const { resolvedTheme } = useTheme();
  return <ToastContainer position="top-center" autoClose={2500} theme={resolvedTheme === "light" ? "light" : "dark"} />;
}
