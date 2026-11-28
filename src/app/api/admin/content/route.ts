import { NextResponse } from "next/server";
import { getContent, saveContent } from "@/lib/contentStore";

export async function GET() {
  const data = getContent();
  return NextResponse.json({
    site: data.site,
    slides: data.slides,
    articles: data.articles,
    popup: data.popup,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const current = getContent();

    // Verify PIN
    const validPin = process.env.ADMIN_PIN || current.adminPin;
    if (body.pin !== validPin) {
      return NextResponse.json({ error: "PIN Admin salah!" }, { status: 401 });
    }

    const updated = saveContent({
      site: body.site,
      slides: body.slides,
      articles: body.articles,
      popup: body.popup,
      adminPin: body.newPin || current.adminPin,
    });

    return NextResponse.json({
      success: true,
      message: "Perubahan berhasil disimpan!",
      site: updated.site,
      slides: updated.slides,
      articles: updated.articles,
      popup: updated.popup,
    });
  } catch (error) {
    console.error("Failed to update content:", error);
    return NextResponse.json({ error: "Gagal menyimpan perubahan ke server." }, { status: 500 });
  }
}
