"use client";

import React, { useId, useRef, useState } from "react";
import type { UploadFolder } from "@/lib/cloudinary";

interface MediaUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: UploadFolder;
  acceptType: "image" | "pdf";
  helperText?: string;
  errorMessage?: string;
  required?: boolean;
}

const MAX_BYTES_MAP = {
  image: 5 * 1024 * 1024, // 5 MB
  pdf: 10 * 1024 * 1024, // 10 MB
};

const ACCEPT_ATTR_MAP = {
  image: "image/jpeg,image/png,image/webp",
  pdf: "application/pdf",
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function MediaUploader({
  label,
  value,
  onChange,
  folder,
  acceptType,
  helperText,
  errorMessage,
  required = false,
}: MediaUploaderProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadMeta, setUploadMeta] = useState<{
    filename: string;
    sizeLabel: string;
    provider: "cloudinary" | "local";
  } | null>(null);

  const displayedError = uploadError || errorMessage;

  const validateBeforeUpload = (file: File): string | null => {
    const maxBytes = MAX_BYTES_MAP[acceptType];
    const maxLabel = acceptType === "image" ? "5 MB" : "10 MB";

    if (acceptType === "image") {
      const validImageTypes = ["image/jpeg", "image/png", "image/webp"];
      if (!validImageTypes.includes(file.type)) {
        return "Format gambar harus JPG, PNG, atau WEBP.";
      }
    } else if (file.type !== "application/pdf") {
      return "Dokumen harus berformat PDF (.pdf).";
    }

    if (file.size > maxBytes) {
      return `Ukuran berkas (${formatFileSize(file.size)}) melebihi batas maksimal ${maxLabel}.`;
    }

    return null;
  };

  const processFileUpload = async (file: File) => {
    setUploadError(null);

    const clientValidationError = validateBeforeUpload(file);
    if (clientValidationError) {
      setUploadError(clientValidationError);
      return;
    }

    setIsUploading(true);

    try {
      const payload = new FormData();
      payload.append("file", file);
      payload.append("folder", folder);
      payload.append("acceptType", acceptType);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: payload,
      });

      const result = await response.json();

      if (!response.ok || !result.success || !result.data?.url) {
        setUploadError(
          result.message || "Gagal mengunggah berkas. Silakan coba kembali."
        );
        return;
      }

      onChange(result.data.url);
      setUploadMeta({
        filename: result.data.originalFilename || file.name,
        sizeLabel: formatFileSize(result.data.bytes || file.size),
        provider: result.data.storageProvider || "local",
      });
    } catch {
      setUploadError(
        "Koneksi terputus saat mengunggah berkas. Periksa jaringan Anda lalu coba lagi."
      );
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      void processFileUpload(selectedFile);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (isUploading) return;

    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      void processFileUpload(droppedFile);
    }
  };

  const handleClear = () => {
    onChange("");
    setUploadMeta(null);
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openFilePicker = () => {
    if (!isUploading) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-[var(--color-text-primary)]"
        >
          {label}{" "}
          {required && (
            <span className="text-[var(--color-accent-hover)]" aria-hidden="true">
              *
            </span>
          )}
        </label>

        {uploadMeta && value && (
          <span className="rounded-md bg-[var(--color-bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-text-muted)]">
            {uploadMeta.provider === "cloudinary"
              ? "Tersimpan di Cloudinary"
              : "Mode Lokal Sementara"}
          </span>
        )}
      </div>

      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        accept={ACCEPT_ATTR_MAP[acceptType]}
        onChange={handleFileInputChange}
        disabled={isUploading}
        className="sr-only"
      />

      {/* Kondisi 1: Sudah Ada File Terunggah */}
      {value && !isUploading ? (
        <div
          className={`overflow-hidden rounded-xl border bg-[var(--color-bg-surface)] p-4 transition-colors ${
            displayedError
              ? "border-[var(--color-accent-hover)]"
              : "border-[var(--color-border)]"
          }`}
        >
          {acceptType === "image" ? (
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-subtle)] sm:w-40">
                <img
                  src={value}
                  alt={`Pratinjau ${label}`}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <p className="truncate text-sm font-semibold text-[var(--color-text-primary)]">
                  {uploadMeta?.filename || "Gambar Terpasang"}
                </p>
                {uploadMeta?.sizeLabel && (
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Ukuran: {uploadMeta.sizeLabel}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={openFilePicker}
                    className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-bg-subtle)]"
                  >
                    Ganti Gambar
                  </button>
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--color-bg-subtle)] text-xs font-extrabold uppercase text-[var(--color-primary)]">
                  PDF
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--color-text-primary)]">
                    {uploadMeta?.filename || "Dokumen Datasheet PDF"}
                  </p>
                  <div className="mt-0.5 flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
                    {uploadMeta?.sizeLabel && <span>{uploadMeta.sizeLabel}</span>}
                    <a
                      href={value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent-hover)]"
                    >
                      Buka Pratinjau &#8599;
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={openFilePicker}
                  className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-bg-subtle)]"
                >
                  Ganti PDF
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)]"
                >
                  Hapus
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Kondisi 2: Area Pilih / Seret Berkas atau Sedang Mengunggah */
        <div
          role="button"
          tabIndex={0}
          onClick={openFilePicker}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openFilePicker();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!isUploading) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
            isDragging
              ? "border-[var(--color-accent)] bg-[var(--color-bg-subtle)]"
              : displayedError
              ? "border-[var(--color-accent-hover)] bg-[var(--color-bg-surface)] hover:bg-[var(--color-bg-subtle)]"
              : "border-[var(--color-border)] bg-[var(--color-bg-surface)] hover:border-[var(--color-primary)] hover:bg-[var(--color-bg-subtle)]"
          } ${isUploading ? "pointer-events-none opacity-75" : ""}`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-primary)]" />
              <p className="text-sm font-semibold text-[var(--color-primary)]">
                Mengunggah berkas...
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                Mohon tunggu hingga proses selesai.
              </p>
            </div>
          ) : (
            <>
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-bg-subtle)] text-[var(--color-primary)]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                  />
                </svg>
              </div>
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                Klik untuk memilih berkas{" "}
                <span className="font-normal text-[var(--color-text-muted)]">
                  atau seret ke area ini
                </span>
              </p>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                {acceptType === "image"
                  ? "JPG, PNG, atau WEBP (Maksimal 5 MB)"
                  : "Dokumen PDF (Maksimal 10 MB)"}
              </p>
            </>
          )}
        </div>
      )}

      {/* Pesan Kesalahan atau Panduan Bantuan */}
      {displayedError ? (
        <p role="alert" className="text-xs font-medium text-[var(--color-badge-text)]">
          {displayedError}
        </p>
      ) : helperText ? (
        <p className="text-xs text-[var(--color-text-muted)]">{helperText}</p>
      ) : null}
    </div>
  );
}