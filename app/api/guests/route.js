import { promises as fs } from 'fs';
import path from 'path';

const guestsPath = path.join(process.cwd(), 'data/guests.json');

export async function GET() {
    const data = await fs.readFile(guestsPath, 'utf-8');
    return Response.json(JSON.parse(data));
}

export async function POST(req) {
    const body = await req.json();
    const data = await fs.readFile(guestsPath, 'utf-8');
    const guests = JSON.parse(data);
    const newGuest = { id: Date.now(), ...body };
    guests.push(newGuest);
    await fs.writeFile(guestsPath, JSON.stringify(guests, null, 2));
    return Response.json(newGuest);
}