import { v2 as cloudinary } from "cloudinary";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export type UploadFolder =
  | "products"
  | "services"
  | "projects"
  | "news"
  | "hero"
  | "datasheets";

export interface UploadAssetResult {
  url: string;
  publicId: string;
  storageProvider: "cloudinary" | "local";
  originalFilename: string;
  bytes: number;
}

const ALLOWED_FOLDERS: UploadFolder[] = [
  "products",
  "services",
  "projects",
  "news",
  "hero",
  "datasheets",
];

export function normalizeUploadFolder(rawFolder: string | null): UploadFolder {
  if (rawFolder && ALLOWED_FOLDERS.includes(rawFolder as UploadFolder)) {
    return rawFolder as UploadFolder;
  }
  return "products";
}

export function isCloudinaryConfigured(): boolean {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  return Boolean(cloudName && apiKey && apiSecret);
}

function sanitizeBaseFilename(filename: string): string {
  const parsed = path.parse(filename);
  const cleanName = parsed.name
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

  return cleanName || "berkas-wmi";
}

export async function uploadMediaAsset(params: {
  buffer: Buffer;
  originalFilename: string;
  extension: string;
  folder: UploadFolder;
  isPdf: boolean;
}): Promise<UploadAssetResult> {
  const { buffer, originalFilename, extension, folder, isPdf } = params;
  const safeBaseName = sanitizeBaseFilename(originalFilename);
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  // Mode 1: Unggah langsung ke Cloudinary jika kredensial .env sudah diisi
  if (isCloudinaryConfigured()) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME!.trim(),
      api_key: process.env.CLOUDINARY_API_KEY!.trim(),
      api_secret: process.env.CLOUDINARY_API_SECRET!.trim(),
      secure: true,
    });

    const targetFolder = `wahana-mitra/${folder}`;
    const publicId = isPdf
      ? `${safeBaseName}-${uniqueSuffix}.pdf`
      : `${safeBaseName}-${uniqueSuffix}`;

    const uploaded = await new Promise<{
      secure_url: string;
      public_id: string;
      bytes: number;
    }>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: targetFolder,
          public_id: publicId,
          resource_type: isPdf ? "raw" : "image",
          overwrite: false,
        },
        (error, result) => {
          if (error || !result) {
            reject(error || new Error("Gagal menerima respons dari Cloudinary."));
            return;
          }
          resolve({
            secure_url: result.secure_url,
            public_id: result.public_id,
            bytes: result.bytes,
          });
        }
      );

      uploadStream.end(buffer);
    });

    return {
      url: uploaded.secure_url,
      publicId: uploaded.public_id,
      storageProvider: "cloudinary",
      originalFilename,
      bytes: uploaded.bytes,
    };
  }

  // Mode 2: Simpan ke public/uploads sementara selama kredensial Cloudinary belum diatur
  const localFileName = `${uniqueSuffix}-${safeBaseName}.${extension}`;
  const relativeDir = path.join("uploads", folder);
  const absoluteDir = path.join(process.cwd(), "public", relativeDir);
  const absoluteFilePath = path.join(absoluteDir, localFileName);

  await mkdir(absoluteDir, { recursive: true });
  await writeFile(absoluteFilePath, buffer);

  return {
    url: `/uploads/${folder}/${localFileName}`,
    publicId: `local/${folder}/${localFileName}`,
    storageProvider: "local",
    originalFilename,
    bytes: buffer.byteLength,
  };
}