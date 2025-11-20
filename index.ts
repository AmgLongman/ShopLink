export interface Env {
  DB: D1Database;
}

const ADMIN_ID = 'mka52ZioH-EBmvtTTJyvUkyjSIsI1wmTDIHfcPr9mAc69XSi_qQcUCYNEufYSJFscIQ6SA';

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    
    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Encrypted-Yw-ID, X-Is-Login',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    const userId = request.headers.get('X-Encrypted-Yw-ID');
    const isAdmin = userId === ADMIN_ID;

    try {
      // Admin check endpoint
      if (url.pathname === '/api/admin/check') {
        return new Response(JSON.stringify({ isAdmin }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      if (url.pathname === '/api/products') {
        if (request.method === 'GET') {
          const { results } = await env.DB.prepare('SELECT * FROM products ORDER BY created_at DESC').all();
          return new Response(JSON.stringify(results), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }
        
        if (request.method === 'POST') {
          if (!isAdmin) {
            return new Response(JSON.stringify({ error: 'Unauthorized' }), {
              status: 403,
              headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
          }

          const body = await request.json() as any;
          const { name, description, price, currency, image_url, affiliate_link, platform, category } = body;
          
          if (!name || !price) {
            return new Response(JSON.stringify({ error: 'Missing required fields' }), {
              status: 400,
              headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            });
          }

          const stmt = env.DB.prepare(
            'INSERT INTO products (name, description, price, currency, image_url, affiliate_link, platform, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
          );
          
          await stmt.bind(name, description || '', price, currency || 'USD', image_url || '', affiliate_link || '', platform || 'Other', category || 'General').run();
          
          return new Response(JSON.stringify({ success: true }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }
      }

      // Handle DELETE /api/products/:id
      if (url.pathname.startsWith('/api/products/') && request.method === 'DELETE') {
        if (!isAdmin) {
          return new Response(JSON.stringify({ error: 'Unauthorized' }), {
            status: 403,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          });
        }

        const id = url.pathname.split('/').pop();
        if (!id) {
          return new Response(JSON.stringify({ error: 'Missing ID' }), { status: 400, headers: corsHeaders });
        }

        await env.DB.prepare('DELETE FROM products WHERE id = ?').bind(id).run();
        return new Response(JSON.stringify({ success: true }), {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }

      return new Response('Not Found', { status: 404, headers: corsHeaders });
    } catch (error: any) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
};
