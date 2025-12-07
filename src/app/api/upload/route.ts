import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData();

    // Extract textual fields
    const projectName = data.get('projectName') as string || '';
    const device = data.get('device') as string || '';
    const idlin = data.get('idlin') as string || '';
    const idsat = data.get('idsat') as string || '';
    const vgs = data.get('vgs') as string || '';
    const vds = data.get('vds') as string || '';

    // Extract files
    const measurementFiles = data.getAll('measurementFiles') as File[];
    const modelCardFiles = data.getAll('modelCardFiles') as File[];

    // Ensure upload directory exists
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    try {
      await mkdir(uploadDir, { recursive: true });
    } catch (e) {
      // ignore if exists
    }

    const savedMeasurementPaths: string[] = [];
    const savedModelPaths: string[] = [];

    // Helper to save file
    const saveFile = async (file: File) => {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      // Sanitize filename to prevent issues (basic)
      const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
      const uniqueName = `${Date.now()}-${safeName}`;
      const path = join(uploadDir, uniqueName);
      await writeFile(path, buffer);
      return `/uploads/${uniqueName}`; // Return relative path for DB
    };

    // Save all files
    for (const file of measurementFiles) {
      const path = await saveFile(file);
      savedMeasurementPaths.push(path);
    }

    for (const file of modelCardFiles) {
      const path = await saveFile(file);
      savedModelPaths.push(path);
    }

    // Call External API
    const payload = {
      projectName,
      device,
      idlin,
      idsat,
      vgs,
      vds,
      measurementFiles: savedMeasurementPaths,
      modelCardFiles: savedModelPaths
    };

    console.log("Sending data to external API:", payload);

    try {
      const apiResponse = await fetch('http://localhost:3100/api/inserdata', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!apiResponse.ok) {
        console.error("External API Warning:", await apiResponse.text());
      }
    } catch (apiError) {
      console.error("Failed to call external API:", apiError);
      // Dependent on requirements, we might want to fail the request or just log
    }

    console.log(`Processed project: ${projectName}, Saved ${savedMeasurementPaths.length + savedModelPaths.length} files.`);

    return NextResponse.json({ success: true });

  } catch (e: any) {
    console.error('Upload error:', e);
    return NextResponse.json({ success: false, error: e.message }, { status: 500 });
  }
}
