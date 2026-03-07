import { Webhook } from 'svix';
import { Request, Response } from 'express';
import { WebhookEvent, createClerkClient } from '@clerk/backend';

export async function handleClerkWebhook(req: Request, res: Response) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env');
  }

  // Get the headers
  const svix_id = req.headers["svix-id"] as string;
  const svix_timestamp = req.headers["svix-timestamp"] as string;
  const svix_signature = req.headers["svix-signature"] as string;

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return res.status(400).json({ error: 'Error occurred -- no svix headers' });
  }

  // Get the body
  const payload = req.body;
  const body = JSON.stringify(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return res.status(400).json({ error: 'Error occurred verifying webhook' });
  }

  // Handle the webhook
  const eventType = evt.type;
  
  if (eventType === 'user.created') {
    const { id,  } = evt.data;
    
    // Add default metadata to new user
    const newClerkClient =  createClerkClient({
        secretKey: process.env.CLERK_SECRET_KEY
    });
    await newClerkClient.users.updateUser(id, {
      publicMetadata: {
        credits: {
          search: 100,
          emailDecrypt: 50,
          csvDownload: 10
        },
        plan: 'free',
        signupDate: new Date().toISOString(),
        totalSearches: 0,
        totalEmailDecrypts: 0,
        totalCsvDownloads: 0
      },
      privateMetadata: {
        internalNotes: '',
        lastActivity: new Date().toISOString(),
        isActive: true
      }
    });
  }

  return res.status(200).json({ message: 'Success' });
}