import { NextRequest, NextResponse } from "next/server";
import { normalizeUploadFolder, uploadMediaAsset } from "@/lib/cloudinary";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_PDF_BYTES = 10 * 1024 * 1024; // 10 MB

interface DetectedFileType {
  extension: "jpg" | "png" | "webp" | "pdf";
  isPdf: boolean;
}

function detectFileSignature(buffer: Buffer): DetectedFileType | null {
  if (buffer.length < 12) return null;

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { extension: "jpg", isPdf: false };
  }

  // PNG: 89 50 4E 47
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { extension: "png", isPdf: false };
  }

  // WEBP: "RIFF" (0..3) dan "WEBP" (8..11)
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { extension: "webp", isPdf: false };
  }

  // PDF: "%PDF"
  if (buffer.subarray(0, 4).toString("ascii") === "%PDF") {
    return { extension: "pdf", isPdf: true };
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const rawFile = formData.get("file");
    const rawFolder = formData.get("folder");
    const rawAcceptType = formData.get("acceptType");

    if (!rawFile || !(rawFile instanceof File)) {
      return NextResponse.json(
        {
          success: false,
          message: "Berkas tidak ditemukan. Pilih berkas terlebih dahulu sebelum mengunggah.",
        },
        { status: 400 }
      );
    }

    const arrayBuffer = await rawFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const detected = detectFileSignature(buffer);

    if (!detected) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Format berkas tidak didukung atau rusak. Gunakan gambar JPG, PNG, WEBP, atau dokumen PDF yang valid.",
        },
        { status: 400 }
      );
    }

    const acceptType = typeof rawAcceptType === "string" ? rawAcceptType : "any";
    if (acceptType === "image" && detected.isPdf) {
      return NextResponse.json(
        {
          success: false,
          message: "Kolom ini hanya menerima berkas gambar (JPG, PNG, atau WEBP).",
        },
        { status: 400 }
      );
    }

    if (acceptType === "pdf" && !detected.isPdf) {
      return NextResponse.json(
        {
          success: false,
          message: "Kolom ini hanya menerima dokumen berformat PDF.",
        },
        { status: 400 }
      );
    }

    const maxBytes = detected.isPdf ? MAX_PDF_BYTES : MAX_IMAGE_BYTES;
    const maxLabel = detected.isPdf ? "10 MB" : "5 MB";

    if (buffer.byteLength > maxBytes) {
      const currentMb = (buffer.byteLength / (1024 * 1024)).toFixed(2);
      return NextResponse.json(
        {
          success: false,
          message: `Ukuran berkas (${currentMb} MB) melebihi batas maksimal ${maxLabel}. Perkecil ukuran berkas lalu coba lagi.`,
        },
        { status: 400 }
      );
    }

    const folder = normalizeUploadFolder(
      typeof rawFolder === "string" ? rawFolder : null
    );

    const uploaded = await uploadMediaAsset({
      buffer,
      originalFilename: rawFile.name,
      extension: detected.extension,
      folder,
      isPdf: detected.isPdf,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Berkas berhasil diunggah.",
        data: uploaded,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Kesalahan saat mengunggah berkas:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          "Terjadi gangguan saat memproses unggahan berkas. Periksa konfigurasi server atau coba kembali.",
      },
      { status: 500 }
    );
  }
}