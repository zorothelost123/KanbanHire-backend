import { Response } from 'express';
import axios from 'axios';
import { AuthRequest } from '../middleware/authMiddleware';
import User from '../models/User';

const STRIPE_API_BASE = 'https://api.stripe.com/v1';

const appendIfPresent = (body: URLSearchParams, key: string, value?: string) => {
  if (value) {
    body.append(key, value);
  }
};

export const createCheckoutSession = async (req: AuthRequest, res: Response) => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const frontendUrl = process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:5173';
  const proPriceId = process.env.STRIPE_PRO_PRICE_ID;

  if (!secretKey) {
    return res.status(500).json({ message: 'Stripe secret key is missing from environment variables' });
  }

  try {
    const user = await User.findById(req.user!.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const body = new URLSearchParams();
    body.append('mode', 'subscription');
    body.append('success_url', `${frontendUrl}/subscription?checkout=success&session_id={CHECKOUT_SESSION_ID}`);
    body.append('cancel_url', `${frontendUrl}/subscription?checkout=cancelled`);
    body.append('allow_promotion_codes', 'true');
    body.append('metadata[userId]', user.id);
    body.append('metadata[plan]', 'pro');
    appendIfPresent(body, 'customer', user.subscription?.stripeCustomerId);

    if (!user.subscription?.stripeCustomerId) {
      body.append('customer_email', user.email);
    }

    if (proPriceId) {
      body.append('line_items[0][price]', proPriceId);
    } else {
      body.append('line_items[0][price_data][currency]', 'inr');
      body.append('line_items[0][price_data][unit_amount]', '49900');
      body.append('line_items[0][price_data][recurring][interval]', 'month');
      body.append('line_items[0][price_data][product_data][name]', 'KanbanHire Pro');
    }

    body.append('line_items[0][quantity]', '1');

    const { data } = await axios.post(`${STRIPE_API_BASE}/checkout/sessions`, body, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    return res.status(200).json({ url: data.url });
  } catch (error: any) {
    const stripeStatus = error.response?.status;
    const stripeMessage = error.response?.data?.error?.message;
    console.error('Stripe checkout session error:', stripeStatus || error.message);
    return res.status(500).json({
      message: 'Could not create Stripe checkout session',
      error: stripeMessage || error.message,
    });
  }
};
