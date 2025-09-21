import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET() {
  const filePath = path.join(process.cwd(), 'data', 'accessories.json');
  try {
    const data = await fs.readFile(filePath, 'utf8');
    const accessories = JSON.parse(data);
    return NextResponse.json(accessories);
  } catch (error) {
    return new NextResponse('Not found', { status: 404 });
  }
}
