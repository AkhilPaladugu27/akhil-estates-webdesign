"use client";

import { motion } from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

export function ImageReveal({
  className,
  wrapperClassName,
  delay = 0,
  alt,
  ...props
}: ImageProps & { wrapperClassName?: string; delay?: number }) {
  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      <motion.div
        className="absolute inset-0 z-10 bg-brand-blue"
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, delay, ease: [0.85, 0, 0.15, 1] }}
        style={{ transformOrigin: "right" }}
      />
      <motion.div
        initial={{ scale: 1.25, opacity: 0.6 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-full"
      >
        <Image alt={alt} className={cn("h-full w-full object-cover", className)} {...props} />
      </motion.div>
    </div>
  );
}
