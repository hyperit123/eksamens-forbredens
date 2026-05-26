import { promises as fs } from 'fs';
import path from 'path';

const eventsPath = path.join(process.cwd(), 'data/events.json');

export async function GET() {
    const data = await fs.readFile(eventsPath, 'utf-8');
    return Response.json(JSON.parse(data));
}

export async function POST(req) {
    const body = await req.json();
    const data = await fs.readFile(eventsPath, 'utf-8');
    const events = JSON.parse(data);
    const newEvent = { id: Date.now(), ...body };
    events.push(newEvent);
    await fs.writeFile(eventsPath, JSON.stringify(events, null, 2));
    return Response.json(newEvent);
}