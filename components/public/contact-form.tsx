"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";

const SUBJECTS = ["general", "project", "collab", "hello"] as const;

export function ContactForm() {
  const t = useTranslations("contact");
  const te = useTranslations("contact.errors");
  const [status, setStatus] = useState<"idle" | "preparing">("idle");

  const schema = z.object({
    name: z.string().min(1, te("nameRequired")).max(60, te("nameTooLong")),
    email: z
      .string()
      .min(1, te("emailRequired"))
      .email(te("emailInvalid")),
    subject: z.string().optional(),
    message: z
      .string()
      .min(1, te("messageRequired"))
      .max(2000, te("messageTooLong")),
  });

  type FormValues = z.infer<typeof schema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function subjectLabel(subject: string): string {
    return t(`subject${subject.charAt(0).toUpperCase()}${subject.slice(1)}`);
  }

  function buildMailtoUrl(values: FormValues): string {
    const subject = values.subject
      ? `${subjectLabel(values.subject)} — from ${values.name}`
      : `Portfolio message from ${values.name}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      "",
      values.message,
    ].join("\n");
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return `mailto:${site.email}?${query}`;
  }

  async function onSubmit(values: FormValues) {
    if (status === "preparing") return;
    setStatus("preparing");

    await new Promise((resolve) => setTimeout(resolve, 600));

    try {
      window.location.href = buildMailtoUrl(values);
      setStatus("idle");
      toast.success(t("mailtoOpened"));
    } catch {
      setStatus("idle");
      toast.error(t("mailtoFailed", { email: site.email }));
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("name")}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t("namePlaceholder")}
                  autoComplete="name"
                  disabled={status === "preparing"}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("email")}</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  autoComplete="email"
                  disabled={status === "preparing"}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("subject")}</FormLabel>
              <FormControl>
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={status === "preparing"}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={t("subjectPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {SUBJECTS.map((subject) => (
                      <SelectItem key={subject} value={subject}>
                        {t(`subject${subject.charAt(0).toUpperCase()}${subject.slice(1)}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("message")}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t("messagePlaceholder")}
                  rows={5}
                  disabled={status === "preparing"}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full sm:w-auto"
          disabled={status === "preparing"}
        >
          {status === "preparing" ? (
            <Loader2 className="animate-spin" aria-hidden="true" />
          ) : (
            <Send aria-hidden="true" />
          )}
          {status === "preparing" ? t("preparing") : t("submit")}
        </Button>
      </form>
    </Form>
  );
}