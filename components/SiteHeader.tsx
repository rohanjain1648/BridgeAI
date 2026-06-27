"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Brand } from "./Brand";
import { ThemeToggle } from "./ThemeToggle";
import { AccessibilityPanel } from "./AccessibilityPanel";

/** Fixed translucent glass header used across pages. */
export function SiteHeader({
  variant = "landing",
}: {
  variant?: "landing" | "app";
}) {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border/50 glass-card !rounded-none !shadow-none"
    >
      <div className="container flex h-16 items-center justify-between">
        <Brand subtitle={variant === "app" ? undefined : "Communication copilot"} />

        <nav className="flex items-center gap-2 sm:gap-3">
          {variant === "landing" ? (
            <Link href="/app" className="btn-primary px-5">
              Open the app <ArrowRight className="size-4" />
            </Link>
          ) : (
            <Link href="/" className="btn-ghost hidden sm:inline-flex">
              <ArrowLeft className="size-4" /> Home
            </Link>
          )}
          <AccessibilityPanel />
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}
