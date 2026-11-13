import express from 'express';
import cors from 'cors';
import { MongoClient, ObjectId, ServerApiVersion } from 'mongodb';
import 'dotenv/config';

const app = express();

// Parse JSON request bodies + allow the Next.js dev origin (localhost:3000) to call this API
app.use(cors());
app.use(express.json());

const uri = process.env.MONGODB_URI;
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// Populated once run() connects; routes below check for it before touching the DB.
let eventsCollection = null;

async function run() {
  try {
    await client.connect();
    await client.db('admin').command({ ping: 1 });
    console.log('Pinged your deployment. You successfully connected to MongoDB!');

    const db = client.db('charity_events');
    eventsCollection = db.collection('events');
    console.log('Events collection ready');
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
  }
}
run();

app.post('/create-event', async (req, res) => {
  console.log('API called');
  try {
    if (!eventsCollection) {
      return res
        .status(503)
        .send({ message: 'Database is not connected yet — check the server logs.' });
    }

    const {
      title,
      description,
      eventType,
      thumbnail,
      location,
      eventDate,
      startTime,
      organizerName,
      organization,
      organizerEmail,
      nidImage,
      status,
    } = req.body;

    // Mirror the form's validation server-side — never trust the client alone.
    if (!title?.trim()) {
      return res.status(400).send({ message: 'Event title is required.' });
    }
    // Drafts only need a title; published events need everything (same rule as the form).
    if (status !== 'draft') {
      if (!eventType || !location?.trim() || !eventDate) {
        return res
          .status(400)
          .send({ message: 'Event type, location and event date are required.' });
      }
      if (new Date(`${eventDate}T23:59:59`) < new Date()) {
        return res.status(400).send({ message: 'Event date must be in the future.' });
      }
    }
    // Organizer info is optional for now (user will enforce it later) — saved when filled.

    const doc = {
      title: title.trim(),
      description: description?.trim() || '',
      eventType: eventType ?? null,
      thumbnail: thumbnail || null,
      location: location?.trim() || '',
      eventDate: eventDate ?? null, // "yyyy-mm-dd" string — sorts correctly for future-events filtering
      startTime: startTime || null,
      status: status === 'draft' ? 'draft' : 'published',
      // Organizer identity — shown on the event page; used for trust/verification.
      organizerName: organizerName?.trim() || null,
      organization: organization?.trim() || null,
      organizerEmail: organizerEmail?.trim() || null,
      nidImage: nidImage || null,
      // TODO: once auth is wired, store the logged-in user's email here (ownership checks depend on it)
      creatorEmail: 'demo@altro.org',
      joinedBy: [],
      createdAt: new Date(),
    };

    const result = await eventsCollection.insertOne(doc);
    console.log('Event saved:', result.insertedId);
    res.status(201).send({ message: 'Event created', insertedId: result.insertedId });
  } catch (err) {
    console.error('Failed to save event:', err);
    res.status(500).send({ message: 'Something went wrong while saving the event.' });
  }
});

const port = 8000;

// Public: all future published events, soonest-first. Optional ?limit=n for the home page.
app.get('/events', async (req, res) => {
  try {
    if (!eventsCollection) {
      return res
        .status(503)
        .send({ message: 'Database is not connected yet — check the server logs.' });
    }

    const parsed = Number.parseInt(req.query.limit, 10);
    const limit = Number.isFinite(parsed) && parsed > 0 ? parsed : 0; // 0 = no cap

    // Local today as "yyyy-mm-dd" — string comparison works with the stored format.
    const today = new Date().toLocaleDateString('en-CA');

    let query = eventsCollection
      .find({ status: 'published', eventDate: { $gte: today } })
      .sort({ eventDate: 1, startTime: 1 }) // soonest upcoming first
      .project({ nidImage: 0 }); // NID photocopy is for verification, never public
    if (limit > 0) {
      query = query.limit(limit);
    }

    const events = await query.toArray();
    res.send({ events });
  } catch (err) {
    console.error('Failed to load events:', err);
    res.status(500).send({ message: 'Something went wrong while loading events.' });
  }
});

// Public: a single published event by id.
app.get('/events/:id', async (req, res) => {
  try {
    if (!eventsCollection) {
      return res
        .status(503)
        .send({ message: 'Database is not connected yet — check the server logs.' });
    }

    const { id } = req.params;
    if (!ObjectId.isValid(id)) {
      return res.status(404).send({ message: 'Event not found.' });
    }

    const doc = await eventsCollection.findOne({
      _id: new ObjectId(id),
      status: 'published',
    });
    if (!doc) {
      return res.status(404).send({ message: 'Event not found.' });
    }

    // Never expose the NID photocopy publicly — only whether it was provided.
    const { nidImage, ...event } = doc;
    res.send({ event, organizerVerified: Boolean(nidImage) });
  } catch (err) {
    console.error('Failed to load event:', err);
    res.status(500).send({ message: 'Something went wrong while loading the event.' });
  }
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
