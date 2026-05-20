const Stripe = require('stripe');

const requiredEnv = [
  'STRIPE_SECRET_KEY',
  'STRIPE_PUBLISHABLE_KEY',
  'STRIPE_PRICE_ID'
];

function json(statusCode, body) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  };
}

exports.handler = async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const missing = requiredEnv.filter((key) => !process.env[key]);
  if (missing.length) {
    return json(500, {
      error: `Missing required environment variables: ${missing.join(', ')}`
    });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (error) {
    return json(400, { error: 'Invalid JSON payload' });
  }

  const email = String(payload.email || '').trim();
  const name = String(payload.name || '').trim();
  const phone = String(payload.phone || '').trim();

  if (!email || !name || !phone) {
    return json(400, { error: 'Name, email, and phone are required' });
  }

  const siteUrl =
    process.env.SITE_URL ||
    process.env.URL ||
    `${event.headers['x-forwarded-proto'] || 'https'}://${event.headers.host}`;

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      ui_mode: 'embedded',
      customer_email: email,
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1
        }
      ],
      subscription_data: {
        trial_period_days: 7,
        metadata: {
          name,
          phone,
          dream_destination: String(payload.dream_destination || ''),
          traveler_type: String(payload.traveler_type || '')
        }
      },
      phone_number_collection: {
        enabled: true
      },
      metadata: {
        name,
        phone,
        dream_destination: String(payload.dream_destination || ''),
        traveler_type: String(payload.traveler_type || ''),
        source: 'roots-and-routes-landing-page'
      },
      return_url: `${siteUrl}/?checkout_session_id={CHECKOUT_SESSION_ID}`
    });

    return json(200, {
      clientSecret: session.client_secret,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY
    });
  } catch (error) {
    return json(500, {
      error: error.message || 'Unable to create checkout session'
    });
  }
};

