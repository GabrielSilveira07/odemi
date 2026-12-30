"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FadeIn, SectionHead } from "@/components/ui/Reveal";
import { contact, site } from "@/content/site";
import { contactSchema, type FieldErrors } from "@/lib/contact-schema";
import { cn } from "@/lib/cn";

type Status = { kind: "idle" | "sending" | "success" | "error"; message?: string };

const control =
  "w-full rounded-xl border bg-surface px-4 py-3.5 text-[16px] text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-accent";

function Field({
  name, label, error, type = "text", textarea, autoComplete, placeholder, children,
}: {
  name: string; label: string; error?: string; type?: string; textarea?: boolean;
  autoComplete?: string; placeholder?: string; children?: React.ReactNode;
}) {
  const id = `f-${name}`;
  const props = {
    id, name, autoComplete, placeholder,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-erro` : undefined,
    className: cn(control, error ? "border-[#FF6B5B]" : "border-line"),
  };
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] text-soft">{label}</label>
      {children ? (
        <select {...props} defaultValue="" className={cn(props.className, "cursor-pointer appearance-none")}>{children}</select>
      ) : textarea ? (
        <textarea {...props} rows={4} className={cn(props.className, "resize-none")} />
      ) : (
        <input {...props} type={type} />
      )}
      {error && <p id={`${id}-erro`} className="text-[13px] text-[#FF6B5B]">{error}</p>}
    </div>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) {
      const f: FieldErrors = {};
      for (const i of parsed.error.issues) {
        const k = i.path[0] as keyof FieldErrors;
        f[k] ??= i.message;
      }
      setErrors(f);
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    setErrors({});
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        form.reset();
        setStatus({ kind: "success", message: "Mensagem enviada. A resposta chega no e-mail informado." });
      } else {
        if (json.fields) setErrors(json.fields);
        setStatus({ kind: "error", message: json.error ?? "Revise os campos destacados." });
      }
    } catch {
      setStatus({ kind: "error", message: "Sem conexão. Tente novamente." });
    }
  }

  const channels = [
    { k: "E-mail", v: site.contact.email, href: site.contact.email ? `mailto:${site.contact.email}` : null },
    { k: "WhatsApp", v: site.contact.whatsapp, href: site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}` : null },
  ];

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="border-t border-line py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <SectionHead id="contato-titulo" label={contact.label} title={contact.title} em={contact.em} className="md:mb-8" />
          <FadeIn>
            <p className="max-w-[30em] text-[17px] leading-[1.7] text-soft">{contact.lead}</p>
            <dl className="mt-10 border-t border-line">
              {channels.map((c) => (
                <div key={c.k} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                  <dt className="text-[14px] text-muted">{c.k}</dt>
                  <dd className={cn("text-[15px]", c.v ? "text-ink" : "text-muted")}>
                    {c.href ? <a href={c.href} className="hover:text-accent">{c.v}</a> : "A confirmar"}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            aria-describedby="form-status"
            className="relative flex flex-col gap-5 rounded-3xl border border-line bg-surface/40 p-6 md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="nome" label="Nome" autoComplete="name" error={errors.nome} />
              <Field name="email" label="E-mail" type="email" autoComplete="email" error={errors.email} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field name="empresa" label="Empresa (opcional)" autoComplete="organization" error={errors.empresa} />
              <Field name="tipo" label="Tipo de projeto" error={errors.tipo}>
                <option value="" disabled>Selecione</option>
                {contact.projectTypes.map((t) => <option key={t}>{t}</option>)}
              </Field>
            </div>
            <Field name="mensagem" label="O que precisa ser construído?" textarea error={errors.mensagem} />

            {/* honeypot */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label>Site<input name="site" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" disabled={status.kind === "sending"} className="w-full sm:w-auto">
                {status.kind === "sending" ? "Enviando…" : "Enviar mensagem"}
              </Button>
              <p
                id="form-status"
                role="status"
                className={cn("text-[13px]", status.kind === "error" ? "text-[#FF6B5B]" : status.kind === "success" ? "text-accent" : "text-muted")}
              >
                {status.message}
              </p>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
