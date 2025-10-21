import { serve } from 'https://deno.land/std@0.192.0/http/server.ts';

// CORS headers — change '*' to your frontend domain in production
const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // 🔒 Replace '*' with your frontend domain in production
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-client-info, apikey',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    // CORS preflight
    return new Response('OK', { headers: corsHeaders });
  }

  try {
    const body = await req.json();

    const amount: string = body.amount;
    const userId: string = body.userId;

    if (!amount || !userId) {
      return new Response(
        JSON.stringify({ error: 'Missing amount or userId in request body' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Supabase Edge Functions environment variables are accessed via Deno.env.get
    const PAYPAL_CLIENT_ID = Deno.env.get('PAYPAL_CLIENT_ID');
    const PAYPAL_SECRET = Deno.env.get('PAYPAL_SECRET');

    if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET) {
      return new Response(
        JSON.stringify({ error: 'Missing PayPal credentials in environment' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get OAuth token from PayPal
    const tokenRes = await fetch('https://api-m.paypal.com/v1/oauth2/token', {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + btoa(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    });

    if (!tokenRes.ok) {
      const errorBody = await tokenRes.text();
      return new Response(
        JSON.stringify({ error: 'Failed to get PayPal token', detail: errorBody }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const tokenData = await tokenRes.json();
    const accessToken: string = tokenData.access_token;

    if (!accessToken) {
      return new Response(
        JSON.stringify({ error: 'No access token received from PayPal' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create PayPal order
    const orderRes = await fetch('https://api-m.paypal.com/v2/checkout/orders', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: 'USD',
              value: amount,
            },
          },
        ],
        application_context: {
          brand_name: 'FitBookPro',
          return_url: 'https://fitbookpro.ai/paypal/success',
          cancel_url: 'https://fitbookpro.ai/paypal/cancel',
        },
      }),
    });

    if (!orderRes.ok) {
      const errorBody = await orderRes.text();
      return new Response(
        JSON.stringify({ error: 'Failed to create PayPal order', detail: errorBody }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const orderData = await orderRes.json();

    const approvalUrl: string | undefined = orderData.links?.find((link: any) => link.rel === 'approve')?.href;

    if (!approvalUrl) {
      return new Response(
        JSON.stringify({ error: 'No approval URL found in PayPal order response' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Return order ID and approval URL
    return new Response(
      JSON.stringify({ orderId: orderData.id, approvalUrl }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('PayPal server error:', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error', detail: String(err) }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
