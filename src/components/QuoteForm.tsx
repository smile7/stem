"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { SiteDictionary } from "@/content/site";
import { CONTACT } from "@/content/site";
import { ArrowRightIcon } from "./Icons";

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function QuoteForm({ dict }: { dict: SiteDictionary }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState<{
    mailtoUrl: string;
    plainText: string;
    fileName: string | null;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const nameId = useId();
  const contactId = useId();
  const descId = useId();
  const fileId = useId();

  useEffect(() => {
    const onSelectService = (e: Event) => {
      const detail = (e as CustomEvent<{ serviceTitle?: string }>).detail;
      if (!detail?.serviceTitle) return;
      const title = detail.serviceTitle;
      setSelectedServices((prev) =>
        prev.includes(title) ? prev : [...prev, title]
      );
    };
    window.addEventListener("stem:select-service", onSelectService);
    return () =>
      window.removeEventListener("stem:select-service", onSelectService);
  }, []);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedContact || !trimmedDesc) {
      setError(dict.quote.validationError);
      return;
    }

    setError(null);
    setCopied(false);

    const subject = `${dict.quote.emailSubjectPrefix} ${trimmedName}`;
    const lines = [
      `${dict.quote.emailFieldName}: ${trimmedName}`,
      `${dict.quote.emailFieldContact}: ${trimmedContact}`,
    ];
    if (selectedServices.length > 0) {
      lines.push(
        `${dict.quote.emailFieldServices}: ${selectedServices.join(", ")}`
      );
    }
    lines.push("", `${dict.quote.emailFieldDescription}:`, trimmedDesc);
    if (file) {
      lines.push("", `${dict.quote.emailFieldFile}: ${file.name}`);
    }

    const body = lines.join("\n");
    const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setPrepared({
      mailtoUrl,
      plainText: `To: ${CONTACT.email}\nSubject: ${subject}\n\n${body}`,
      fileName: file ? file.name : null,
    });

    window.location.href = mailtoUrl;
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <form className="quote-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <span className="field-label">{dict.quote.servicesLabel}</span>
        <div className="chip-group">
          {dict.services.items.map((item) => {
            const active = selectedServices.includes(item.title);
            return (
              <button
                key={item.id}
                type="button"
                className="chip"
                aria-pressed={active}
                onClick={() => toggleService(item.title)}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      </div>

      <div className="form-row-2">
        <div className="field">
          <label htmlFor={nameId} className="field-label">
            {dict.quote.nameLabel} *
          </label>
          <input
            id={nameId}
            type="text"
            className="input"
            required
            autoComplete="name"
            placeholder={dict.quote.namePlaceholder}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor={contactId} className="field-label">
            {dict.quote.contactLabel} *
          </label>
          <input
            id={contactId}
            type="text"
            className="input"
            required
            autoComplete="email"
            placeholder={dict.quote.contactPlaceholder}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor={descId} className="field-label">
          {dict.quote.descriptionLabel} *
        </label>
        <textarea
          id={descId}
          className="textarea"
          required
          placeholder={dict.quote.descriptionPlaceholder}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor={fileId} className="field-label">
          {dict.quote.fileLabel}
        </label>
        <div className="file-drop">
          <input
            ref={fileInputRef}
            id={fileId}
            type="file"
            className="sr-only-input"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
          <div className="file-drop-info">
            {file ? (
              <>
                <span className="file-drop-name">{file.name}</span>
                <span>{formatSize(file.size)}</span>
              </>
            ) : (
              <span>{dict.quote.fileHint}</span>
            )}
          </div>
          <div style={{ display: "flex", gap: "0.5rem", flexShrink: 0 }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              {dict.quote.fileChoose}
            </button>
            {file && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setFile(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
              >
                {dict.quote.fileRemove}
              </button>
            )}
          </div>
        </div>
      </div>

      <p className="form-notice">{dict.quote.mailtoNotice}</p>

      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}

      <div>
        <button type="submit" className="btn btn-primary">
          {dict.quote.submit}
          <ArrowRightIcon size={17} />
        </button>
      </div>

      {prepared && (
        <div className="form-result" role="status" aria-live="polite">
          <h3>{dict.quote.openedTitle}</h3>
          <p>{dict.quote.openedText}</p>
          {prepared.fileName && (
            <div className="form-result-file">
              {dict.quote.fileAttachReminder} <strong>{prepared.fileName}</strong>
            </div>
          )}
          <div className="form-result-actions">
            <a href={prepared.mailtoUrl} className="btn btn-primary btn-sm">
              {dict.quote.reopenEmail}
            </a>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleCopy}
            >
              {copied ? dict.quote.copied : dict.quote.copyText}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
