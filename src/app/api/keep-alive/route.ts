import { NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

// This endpoint is used to ping the Supabase database periodically
// to prevent it from being paused due to inactivity on the free tier.
export async function GET(request: Request) {
  try {
    // We must use an authorization header or a secret token to prevent abuse
    // For this simple example, we can check a search param or an Authorization header
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    // If you want to secure this, uncomment the following lines and add CRON_SECRET to your .env.local
    // if (token !== process.env.CRON_SECRET) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    const supabase = await createClient();
    
    // Perform a lightweight query to wake up/keep alive the database
    // Fetching 1 row from services is very lightweight
    const { data, error } = await supabase
      .from('services')
      .select('id')
      .limit(1);

    if (error) {
      throw error;
    }

    return NextResponse.json(
      { status: 'ok', message: 'Supabase ping successful', timestamp: new Date().toISOString() },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { status: 'error', message: error.message },
      { status: 500 }
    );
  }
}
