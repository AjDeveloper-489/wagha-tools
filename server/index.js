const express    = require('express');
const mongoose   = require('mongoose');
const nodemailer = require('nodemailer');
const cors       = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());

// ── CORS ──────────────────────────────────────────────────────────────────────
const allowedOrigins = ['http://localhost:3000', process.env.CLIENT_ORIGIN].filter(Boolean);
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  }
}));

// ── Mongoose Schemas ──────────────────────────────────────────────────────────
const trackingEventSchema = new mongoose.Schema({
  status:    String,
  message:   String,
  timestamp: { type: Date, default: Date.now }
});

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customer: {
    name: String, phone: String, email: String,
    address: String, city: String, province: String
  },
  items: [{
    id: String, name: String, brand: String,
    price: Number, quantity: Number, image: String
  }],
  total:          Number,
  paymentMethod:  String,
  paymentStatus:  { type: String, default: 'PENDING', enum: ['PENDING','PAID','FAILED'] },
  status: {
    type: String, default: 'PENDING',
    enum: ['PENDING','CONFIRMED','PROCESSING','PACKED','SHIPPED','OUT_FOR_DELIVERY',
           'DELIVERED','CANCELLED','RETURNED','RTO','FAILED_DELIVERY']
  },
  courierName:     String,
  courierTracking: String,
  trackingHistory: [trackingEventSchema],
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.model('Order', orderSchema);

// ── Admin Auth Middleware ─────────────────────────────────────────────────────
function adminAuth(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || token !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// ── Rate Limiting (in-memory) ─────────────────────────────────────────────────
const rateLimitMap = new Map();
function rateLimit(req, res, next) {
  const key = req.ip;
  const now = Date.now();
  if (!rateLimitMap.has(key)) rateLimitMap.set(key, []);
  const times = rateLimitMap.get(key).filter(t => now - t < 60000);
  if (times.length >= 10) return res.status(429).json({ error: 'Too many requests. Please wait a minute.' });
  times.push(now);
  rateLimitMap.set(key, times);
  next();
}

// ── Email Helper ──────────────────────────────────────────────────────────────
const STORE = process.env.STORE_NAME || 'Wagha Tools';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

function emailWrapper(title, body) {
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8">
<style>
  body { margin:0; padding:0; background:#f5f5f5; font-family: Arial, sans-serif; }
  .wrap { max-width:600px; margin:0 auto; background:#fff; }
  .header { background:#111; padding:28px 32px; text-align:center; }
  .header-logo { color:#C9A33D; font-size:22px; font-weight:900; letter-spacing:1px; }
  .header-sub  { color:#888; font-size:12px; margin-top:4px; }
  .body   { padding:32px; }
  .title  { font-size:20px; font-weight:800; color:#111; margin:0 0 6px; }
  .sub    { color:#666; font-size:14px; margin:0 0 24px; }
  .info-box { background:#f9f9f9; border-radius:8px; padding:20px; margin-bottom:20px; }
  .info-row { display:flex; justify-content:space-between; padding:7px 0; border-bottom:1px solid #eee; font-size:14px; }
  .info-row:last-child { border-bottom:none; }
  .info-label { color:#666; }
  .info-value { font-weight:700; color:#111; text-align:right; max-width:60%; }
  table.items { width:100%; border-collapse:collapse; margin-bottom:20px; }
  table.items th { background:#f0f0f0; padding:10px 12px; text-align:left; font-size:12px; color:#555; text-transform:uppercase; }
  table.items td { padding:10px 12px; border-bottom:1px solid #eee; font-size:14px; color:#333; }
  .total-row td { font-weight:900; font-size:15px; color:#111; border-top:2px solid #111; border-bottom:none; }
  .status-badge { display:inline-block; padding:5px 14px; border-radius:999px; font-size:12px; font-weight:800; }
  .btn { display:inline-block; background:#C9A33D; color:#111; padding:12px 28px; border-radius:6px; font-weight:800; font-size:14px; text-decoration:none; margin-top:8px; }
  .footer { background:#f5f5f5; padding:20px 32px; text-align:center; font-size:12px; color:#999; }
  .wa-box { background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:16px 20px; display:flex; align-items:center; gap:14px; margin-top:20px; }
</style>
</head>
<body>
<div class="wrap">
  <div class="header">
    <div class="header-logo">🔧 ${STORE}</div>
    <div class="header-sub">Pakistan's Trusted Tool Store</div>
  </div>
  <div class="body">
    ${body}
  </div>
  <div class="footer">
    ${STORE} &nbsp;·&nbsp; ${process.env.STORE_PHONE || ''} &nbsp;·&nbsp; ${process.env.STORE_EMAIL || process.env.EMAIL_USER || ''}
    <br>This is an automated email. Please do not reply directly to this email.
  </div>
</div>
</body></html>`;
}

function paymentInstructions(paymentMethod) {
  const wa = process.env.STORE_WA || '';
  if (paymentMethod === 'COD') {
    return `<div class="info-box" style="border-left:4px solid #22c55e">
      <strong style="color:#15803d">✓ Cash on Delivery</strong>
      <p style="font-size:14px;color:#555;margin:6px 0 0">Keep the exact amount ready when our delivery rider arrives. No advance payment needed.</p>
    </div>`;
  }
  if (paymentMethod === 'JazzCash') {
    return `<div class="info-box" style="border-left:4px solid #e11d48">
      <strong style="color:#be123c">📱 JazzCash Payment Required</strong>
      <p style="font-size:14px;color:#555;margin:6px 0 0">Send payment to: <strong>${process.env.JAZZ_NUM || '[JazzCash number]'}</strong><br>
      After sending, WhatsApp your payment screenshot to: <strong>${wa}</strong></p>
    </div>`;
  }
  if (paymentMethod === 'Easypaisa') {
    return `<div class="info-box" style="border-left:4px solid #16a34a">
      <strong style="color:#15803d">📱 Easypaisa Payment Required</strong>
      <p style="font-size:14px;color:#555;margin:6px 0 0">Send payment to: <strong>${process.env.EASY_NUM || '[Easypaisa number]'}</strong><br>
      After sending, WhatsApp your payment screenshot to: <strong>${wa}</strong></p>
    </div>`;
  }
  if (paymentMethod === 'BankTransfer') {
    return `<div class="info-box" style="border-left:4px solid #2563eb">
      <strong style="color:#1d4ed8">🏦 Bank Transfer Required</strong>
      <p style="font-size:14px;color:#555;margin:6px 0 0">
      Bank: <strong>${process.env.BANK_NAME || '[Bank name]'}</strong><br>
      Account: <strong>${process.env.BANK_ACCOUNT || '[Account number]'}</strong><br>
      Title: <strong>${process.env.BANK_TITLE || '[Account title]'}</strong><br>
      After transfer, WhatsApp your receipt to: <strong>${wa}</strong></p>
    </div>`;
  }
  return '';
}

async function sendCustomerOrderEmail(customer, items, total, orderId, paymentMethod) {
  if (!customer.email) return;
  const itemRows = items.map(i => `
    <tr>
      <td>${i.name}<br><span style="color:#999;font-size:12px">${i.brand}</span></td>
      <td style="text-align:center">${i.quantity}</td>
      <td style="text-align:right">PKR ${(i.price * i.quantity).toLocaleString()}</td>
    </tr>`).join('');

  const body = `
    <p class="title">Order Confirmed! 🎉</p>
    <p class="sub">Hi ${customer.name}, your order has been received. Here are your details.</p>

    <div class="info-box">
      <div class="info-row"><span class="info-label">Order ID</span><span class="info-value" style="color:#C9A33D;font-size:16px">${orderId}</span></div>
      <div class="info-row"><span class="info-label">Date</span><span class="info-value">${new Date().toLocaleDateString('en-PK',{day:'numeric',month:'long',year:'numeric'})}</span></div>
      <div class="info-row"><span class="info-label">Delivery To</span><span class="info-value">${customer.address}, ${customer.city}, ${customer.province}</span></div>
      <div class="info-row"><span class="info-label">Phone</span><span class="info-value">${customer.phone}</span></div>
    </div>

    <table class="items">
      <thead><tr><th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Price</th></tr></thead>
      <tbody>
        ${itemRows}
        <tr class="total-row">
          <td colspan="2">Total</td>
          <td style="text-align:right">PKR ${total.toLocaleString()}</td>
        </tr>
      </tbody>
    </table>

    ${paymentInstructions(paymentMethod)}

    <div style="text-align:center;margin-top:28px">
      <p style="color:#666;font-size:14px">Track your order anytime using your Order ID and phone number.</p>
      <p style="font-size:14px;font-weight:800;color:#111">Order ID: ${orderId}</p>
    </div>
  `;

  await transporter.sendMail({
    from: `"${STORE}" <${process.env.EMAIL_USER}>`,
    to:   customer.email,
    subject: `✅ Order Confirmed: ${orderId} — ${STORE}`,
    html:  emailWrapper('Order Confirmed', body),
  });
}

async function sendAdminOrderEmail(customer, items, total, orderId, paymentMethod) {
  if (!process.env.ADMIN_EMAIL) return;
  const itemRows = items.map(i => `
    <tr>
      <td>${i.name} (${i.brand})</td>
      <td style="text-align:center">${i.quantity}</td>
      <td style="text-align:right">PKR ${(i.price * i.quantity).toLocaleString()}</td>
    </tr>`).join('');

  const body = `
    <p class="title">🛒 New Order Received</p>
    <p class="sub">A new order has been placed on ${STORE}.</p>

    <div class="info-box">
      <div class="info-row"><span class="info-label">Order ID</span><span class="info-value" style="color:#C9A33D">${orderId}</span></div>
      <div class="info-row"><span class="info-label">Customer</span><span class="info-value">${customer.name}</span></div>
      <div class="info-row"><span class="info-label">Phone</span><span class="info-value">${customer.phone}</span></div>
      <div class="info-row"><span class="info-label">Email</span><span class="info-value">${customer.email || '—'}</span></div>
      <div class="info-row"><span class="info-label">Address</span><span class="info-value">${customer.address}, ${customer.city}, ${customer.province}</span></div>
      <div class="info-row"><span class="info-label">Payment</span><span class="info-value">${paymentMethod}</span></div>
      <div class="info-row"><span class="info-label">Total</span><span class="info-value" style="font-size:16px">PKR ${total.toLocaleString()}</span></div>
    </div>

    <table class="items">
      <thead><tr><th>Item</th><th style="text-align:center">Qty</th><th style="text-align:right">Price</th></tr></thead>
      <tbody>
        ${itemRows}
        <tr class="total-row">
          <td colspan="2">Total</td>
          <td style="text-align:right">PKR ${total.toLocaleString()}</td>
        </tr>
      </tbody>
    </table>

    <p style="font-size:14px;color:#555">Log in to your admin panel to manage this order.</p>
  `;

  await transporter.sendMail({
    from:    process.env.EMAIL_USER,
    to:      process.env.ADMIN_EMAIL,
    subject: `🛒 New Order: ${orderId} — PKR ${total.toLocaleString()}`,
    html:    emailWrapper('New Order', body),
  });
}

async function sendStatusUpdateEmail(order, newStatus, message) {
  if (!order.customer.email) return;

  const statusLabels = {
    CONFIRMED:        'Order Confirmed ✅',
    PROCESSING:       'Being Processed ⚙️',
    PACKED:           'Packed & Ready 📦',
    SHIPPED:          'Shipped 🚚',
    OUT_FOR_DELIVERY: 'Out for Delivery 🛵',
    DELIVERED:        'Delivered 🎉',
    CANCELLED:        'Order Cancelled',
    RETURNED:         'Order Returned',
  };

  const statusLabel = statusLabels[newStatus] || newStatus;

  const courierSection = order.courierName ? `
    <div class="info-box" style="border-left:4px solid #22c55e">
      <strong>Courier: ${order.courierName}</strong>
      ${order.courierTracking ? `<p style="font-size:14px;color:#555;margin:4px 0 0">Tracking Number: <strong>${order.courierTracking}</strong></p>` : ''}
    </div>` : '';

  const body = `
    <p class="title">Order Update</p>
    <p class="sub">Hi ${order.customer.name}, here's an update on your order.</p>

    <div class="info-box">
      <div class="info-row"><span class="info-label">Order ID</span><span class="info-value" style="color:#C9A33D">${order.orderId}</span></div>
      <div class="info-row"><span class="info-label">New Status</span><span class="info-value">${statusLabel}</span></div>
    </div>

    ${message ? `<div class="info-box"><p style="font-size:14px;color:#333;margin:0"><strong>Message from store:</strong><br>${message}</p></div>` : ''}

    ${courierSection}

    <div style="text-align:center;margin-top:24px">
      <p style="font-size:14px;color:#666">Track your order anytime:</p>
      <p style="font-weight:800;color:#111">Order ID: ${order.orderId}</p>
    </div>
  `;

  await transporter.sendMail({
    from:    `"${STORE}" <${process.env.EMAIL_USER}>`,
    to:      order.customer.email,
    subject: `Order Update: ${statusLabel} — ${order.orderId}`,
    html:    emailWrapper('Order Update', body),
  });
}

// ── Database Connection ───────────────────────────────────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err.message));

// ── Routes ────────────────────────────────────────────────────────────────────

app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date() }));

// Place order
app.post('/api/order', async (req, res) => {
  try {
    const { orderId: clientId, customer, items, total, paymentMethod } = req.body;
    if (!customer?.name || !customer?.phone || !items?.length) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const orderId = clientId ||
      `WT-${new Date().getFullYear()}-${Math.random().toString(36).substr(2,6).toUpperCase()}`;

    // Prevent duplicate
    const existing = await Order.findOne({ orderId });
    if (existing) return res.json({ success: true, orderId });

    const order = new Order({
      orderId, customer, items, total, paymentMethod,
      trackingHistory: [{ status: 'PENDING', message: 'Order placed successfully' }]
    });
    await order.save();

    // Send emails (non-blocking)
    sendCustomerOrderEmail(customer, items, total, orderId, paymentMethod)
      .catch(err => console.error('Customer email error:', err.message));
    sendAdminOrderEmail(customer, items, total, orderId, paymentMethod)
      .catch(err => console.error('Admin email error:', err.message));

    res.json({ success: true, orderId });
  } catch (err) {
    console.error('Place order error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Track order (phone verification)
app.get('/api/order/:id', rateLimit, async (req, res) => {
  try {
    const { phone } = req.query;
    if (!phone) return res.status(400).json({ error: 'Phone number is required' });

    const order = await Order.findOne({ orderId: req.params.id.toUpperCase() });
    if (!order) return res.status(404).json({ error: 'No order found with those details.' });

    const normalize   = p => p.replace(/\D/g, '').replace(/^0+/, '');
    const storedPhone = normalize(order.customer.phone || '');
    const inputPhone  = normalize(phone);
    if (!storedPhone.endsWith(inputPhone) && !inputPhone.endsWith(storedPhone)) {
      return res.status(404).json({ error: 'No order found with those details.' });
    }

    res.json({
      orderId:         order.orderId,
      status:          order.status,
      paymentStatus:   order.paymentStatus,
      paymentMethod:   order.paymentMethod,
      courierName:     order.courierName,
      courierTracking: order.courierTracking,
      items:           order.items,
      total:           order.total,
      customer: {
        name:     order.customer.name,
        city:     order.customer.city,
        province: order.customer.province,
      },
      trackingHistory: order.trackingHistory,
      createdAt:       order.createdAt
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: list orders
app.get('/api/orders', adminAuth, async (req, res) => {
  try {
    const { search, status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { orderId:          { $regex: search, $options: 'i' } },
        { 'customer.name':  { $regex: search, $options: 'i' } },
        { 'customer.phone': { $regex: search, $options: 'i' } },
      ];
    }
    const total  = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-trackingHistory -items');

    const stats = {
      total:     await Order.countDocuments(),
      pending:   await Order.countDocuments({ status: 'PENDING' }),
      confirmed: await Order.countDocuments({ status: 'CONFIRMED' }),
      shipped:   await Order.countDocuments({ status: 'SHIPPED' }),
      delivered: await Order.countDocuments({ status: 'DELIVERED' }),
      cancelled: await Order.countDocuments({ status: 'CANCELLED' }),
    };

    res.json({ orders, total, stats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: order detail
app.get('/api/order/:id/detail', adminAuth, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id.toUpperCase() });
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: update status
app.patch('/api/order/:id/status', adminAuth, async (req, res) => {
  try {
    const { status, message } = req.body;
    const order = await Order.findOne({ orderId: req.params.id.toUpperCase() });
    if (!order) return res.status(404).json({ error: 'Not found' });

    order.status = status;
    order.trackingHistory.push({
      status,
      message: message || `Status updated to ${status}`
    });
    await order.save();

    // Send status update email
    sendStatusUpdateEmail(order, status, message)
      .catch(err => console.error('Status email error:', err.message));

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: add courier
app.patch('/api/order/:id/courier', adminAuth, async (req, res) => {
  try {
    const { courierName, courierTracking } = req.body;
    const order = await Order.findOne({ orderId: req.params.id.toUpperCase() });
    if (!order) return res.status(404).json({ error: 'Not found' });

    order.courierName     = courierName;
    order.courierTracking = courierTracking;
    if (order.status !== 'SHIPPED') {
      order.status = 'SHIPPED';
      order.trackingHistory.push({
        status:  'SHIPPED',
        message: `Handed to ${courierName}. Tracking number: ${courierTracking}`
      });
    }
    await order.save();

    sendStatusUpdateEmail(order, 'SHIPPED', `Your order has been shipped via ${courierName}. Tracking: ${courierTracking}`)
      .catch(err => console.error('Courier email error:', err.message));

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: update payment
app.patch('/api/order/:id/payment', adminAuth, async (req, res) => {
  try {
    const { paymentStatus } = req.body;
    await Order.updateOne({ orderId: req.params.id.toUpperCase() }, { paymentStatus });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Contact form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !message) return res.status(400).json({ error: 'Name and message are required' });

    if (process.env.ADMIN_EMAIL) {
      const body = `
        <p class="title">📩 New Contact Message</p>
        <div class="info-box">
          <div class="info-row"><span class="info-label">Name</span><span class="info-value">${name}</span></div>
          <div class="info-row"><span class="info-label">Email</span><span class="info-value">${email || '—'}</span></div>
          <div class="info-row"><span class="info-label">Phone</span><span class="info-value">${phone || '—'}</span></div>
        </div>
        <div class="info-box"><p style="font-size:14px;color:#333;margin:0"><strong>Message:</strong><br>${message}</p></div>
      `;
      await transporter.sendMail({
        from:    process.env.EMAIL_USER,
        to:      process.env.ADMIN_EMAIL,
        subject: `📩 Contact Form: ${name}`,
        html:    emailWrapper('Contact Form', body),
      }).catch(err => console.error('Contact email error:', err.message));
    }

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 ${STORE} server running on http://localhost:${PORT}`));
