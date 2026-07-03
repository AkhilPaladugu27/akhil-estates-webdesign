"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(7, "Enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

export function InquiryForm({ propertyTitle }: { propertyTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      message: `Hi, I'm interested in ${propertyTitle}. Please reach out with more details.`,
    },
  });

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="size-10 text-emerald-500" />
        <p className="font-semibold">Inquiry sent</p>
        <p className="text-sm text-muted-foreground">An advisor will reach out within 24 hours.</p>
        <Button variant="outline" size="sm" className="mt-2" onClick={() => setSubmitted(false)}>
          Send another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold">Request Information</h3>

      <div>
        <Label htmlFor="name" className="mb-1.5">Full Name</Label>
        <Input id="name" placeholder="Jane Doe" {...register("name")} aria-invalid={!!errors.name} />
        {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
      </div>

      <div>
        <Label htmlFor="email" className="mb-1.5">Email</Label>
        <Input id="email" type="email" placeholder="jane@email.com" {...register("email")} aria-invalid={!!errors.email} />
        {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>}
      </div>

      <div>
        <Label htmlFor="phone" className="mb-1.5">Phone</Label>
        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" {...register("phone")} aria-invalid={!!errors.phone} />
        {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone.message}</p>}
      </div>

      <div>
        <Label htmlFor="message" className="mb-1.5">Message</Label>
        <Textarea id="message" {...register("message")} aria-invalid={!!errors.message} />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="mt-1 gap-2">
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        Send Inquiry
      </Button>
    </form>
  );
}
