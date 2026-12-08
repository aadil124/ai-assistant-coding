import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export const runtime = 'nodejs';

async function findResumeFile(): Promise<{ buffer: Buffer; fileName: string } | null> {
  const resumeDir = path.join(process.cwd(), 'resume');
  const publicDir = path.join(process.cwd(), 'public');
  const preferredName = 'Mohd_Adil_Ansari_Resume.pdf';

  // 1. Check preferred filename in resume/
  const preferredInResume = path.join(resumeDir, preferredName);
  try {
    const buffer = await fs.readFile(preferredInResume);
    return { buffer, fileName: preferredName };
  } catch {
    // Continue searching
  }

  // 2. Check any .pdf file in resume/ (pick most recently modified)
  try {
    const entries = await fs.readdir(resumeDir);
    const pdfs = entries.filter((name) => name.toLowerCase().endsWith('.pdf'));
    if (pdfs.length > 0) {
      const stats = await Promise.all(
        pdfs.map(async (name) => {
          const fullPath = path.join(resumeDir, name);
          const stat = await fs.stat(fullPath);
          return { name, fullPath, mtimeMs: stat.mtimeMs };
        })
      );
      stats.sort((a, b) => b.mtimeMs - a.mtimeMs);
      const buffer = await fs.readFile(stats[0].fullPath);
      return { buffer, fileName: stats[0].name };
    }
  } catch {
    // Continue to public/ fallback
  }

  // 3. Fallback to public/
  const preferredInPublic = path.join(publicDir, preferredName);
  try {
    const buffer = await fs.readFile(preferredInPublic);
    return { buffer, fileName: preferredName };
  } catch {
    return null;
  }
}

export async function GET() {
  const resume = await findResumeFile();

  if (!resume) {
    return NextResponse.json({ error: 'Resume file not found' }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(resume.buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${resume.fileName}"`,
      'Content-Length': String(resume.buffer.byteLength),
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  });
}
