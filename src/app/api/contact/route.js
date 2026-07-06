import { cookies } from 'next/headers';
import { validateContactForm } from '@/lib/validations';
import { saveToCollection, getCollection } from '@/lib/db';
import { sendNotificationEmail } from '@/lib/email';

// Helper to check admin authorization
async function isAuthorized() {
  const cookieStore = await cookies();
  const session = cookieStore.get('admin_session');
  return session && session.value === 'authenticated';
}

export async function GET() {
  try {
    if (!await isAuthorized()) {
      return Response.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }
    
    const messages = getCollection('messages');
    // Sort messages by date descending
    const sortedMessages = [...messages].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    return Response.json({ success: true, messages: sortedMessages });
  } catch (error) {
    return Response.json(
      { success: false, message: 'Failed to retrieve messages' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Server-side validation
    const { isValid, errors } = validateContactForm(data);
    if (!isValid) {
      return Response.json(
        { success: false, message: 'Invalid form input.', errors },
        { status: 400 }
      );
    }
    
    // Save to file-based JSON DB
    const newMessage = {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
      createdAt: new Date().toISOString()
    };
    
    saveToCollection('messages', newMessage);
    
    // Dispatch async notification email (mocked)
    await sendNotificationEmail(newMessage);
    
    return Response.json(
      { success: true, message: 'Message sent successfully!' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact API error:', error);
    return Response.json(
      { success: false, message: 'Server error processing request.' },
      { status: 500 }
    );
  }
}

