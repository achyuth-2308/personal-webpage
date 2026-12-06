import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(2000),
}).strict();

const responseHeaders = {
  ...corsHeaders,
  'Content-Type': 'application/json; charset=utf-8',
};

function respond(body: Record<string, boolean | string>, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: responseHeaders });
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (request.method !== 'POST') {
    return respond({ error: 'Method not allowed' }, 405);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return respond({ error: 'Invalid request body' }, 400);
  }

  const parsed = submissionSchema.safeParse(payload);
  if (!parsed.success) {
    return respond({ error: 'Please check the message details and try again' }, 400);
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !serviceRoleKey) {
    return respond({ error: 'Message could not be recorded' }, 500);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { error } = await supabase.from('contact_submissions').insert(parsed.data);
  if (error) {
    console.error('Contact submission could not be recorded');
    return respond({ error: 'Message could not be recorded' }, 500);
  }

  return respond({ ok: true });
});