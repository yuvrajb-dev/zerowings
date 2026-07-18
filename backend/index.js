import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { WebSocketServer } from 'ws';
import { createClient } from 'redis';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// POST , it Sends a WhatsApp template message via Meta Cloud API
app.post('/send', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate required fields
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      error: 'All fields are required: name, email, subject, message',
    });
  }

  const {
    WHATSAPP_PHONE_NUMBER_ID,
    WHATSAPP_ACCESS_TOKEN,
    WHATSAPP_TEMPLATE_NAME,
    WHATSAPP_TEMPLATE_LANGUAGE,
    RECIPIENT_PHONE_NUMBER,
  } = process.env;

  // Validate env vars
  if (
    !WHATSAPP_PHONE_NUMBER_ID ||
    !WHATSAPP_ACCESS_TOKEN ||
    !WHATSAPP_TEMPLATE_NAME ||
    !RECIPIENT_PHONE_NUMBER
  ) {
    console.error('Missing WhatsApp API environment variables.');
    return res.status(500).json({
      success: false,
      error: 'Server misconfigured. Missing WhatsApp API credentials.',
    });
  }

  const url = `https://graph.facebook.com/v19.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

  const payload = {
    messaging_product: 'whatsapp',
    to: RECIPIENT_PHONE_NUMBER,
    type: 'template',
    template: {
      name: WHATSAPP_TEMPLATE_NAME,
      language: {
        code: WHATSAPP_TEMPLATE_LANGUAGE || 'en',
      },
      components: [
        {
          type: 'body',
          parameters: [
            { type: 'text', text: name },       // {{1}} Full Name
            { type: 'text', text: email },       // {{2}} Email Address
            { type: 'text', text: subject },     // {{3}} Subject
            { type: 'text', text: message },     // {{4}} Message
          ],
        },
      ],
    },
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('WhatsApp API Error:', JSON.stringify(data, null, 2));
      return res.status(response.status).json({
        success: false,
        error: data.error?.message || 'Failed to send WhatsApp message',
        details: data,
      });
    }

    console.log('WhatsApp message sent successfully:', data);
    return res.status(200).json({
      success: true,
      messageId: data.messages?.[0]?.id,
    });
  } catch (err) {
    console.error('Server error sending WhatsApp message:', err.message);
    return res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// WEBSOCKET SERVER & REDIS INTEGRATION 
const wss = new WebSocketServer({ server });

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const REDIS_CHANNEL = process.env.REDIS_CHANNEL || 'drone_telemetry';

// Create and connect Redis Subscriber
const redisSubscriber = createClient({ url: REDIS_URL });

redisSubscriber.on('error', (err) => console.error('Redis Client Error', err));

await redisSubscriber.connect();
console.log(`Connected to Redis at ${REDIS_URL}`);

//  STATE MANAGEMENT 
let droneState = {
  systemInfo: {
    delay_ms: 0,
    captureTime: null,
    signal_strength: 0,
  },
  telemetry: {
    gps: { lat: 0, lng: 0, alt_m: 0 },
    battery: 0,
    speed_ms: 0,
    flight_mode: 'UNKNOWN',
  },
  anomaly: {
    detected: false,
    count: 0,
    bbox: { x: 0, y: 0, w: 0, h: 0 },
    confidence: 0,
    type: 'None'
  },

  //Dummy video player
  webrtc_url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
};

// It Subscribe to the channel and broadcast to all connected WebSocket clients
await redisSubscriber.subscribe(REDIS_CHANNEL, (message) => {
  try {
    const data = JSON.parse(message);
    const now = new Date();

    // 1. Map System Info
    droneState.systemInfo.captureTime = data.timestamp || data.captureTime || now.toISOString();
    if (data.delay_ms !== undefined) droneState.systemInfo.delay_ms = data.delay_ms;
    if (data.signal_strength !== undefined) droneState.systemInfo.signal_strength = data.signal_strength;

    // 2. Map Telemetry
    if (data.gps && Array.isArray(data.gps)) {
      droneState.telemetry.gps.lat = data.gps[0];
      droneState.telemetry.gps.lng = data.gps[1];
    } else if (data.lat !== undefined && data.lng !== undefined) {
      droneState.telemetry.gps.lat = data.lat;
      droneState.telemetry.gps.lng = data.lng;
    }
    if (data.alt_m !== undefined) droneState.telemetry.gps.alt_m = data.alt_m;
    if (data.battery !== undefined) droneState.telemetry.battery = data.battery;
    if (data.speed_ms !== undefined) droneState.telemetry.speed_ms = data.speed_ms;
    if (data.flight_mode !== undefined) droneState.telemetry.flight_mode = data.flight_mode;

    let logEvent = null;

    // 3. Map Anomaly Status
    if (data.anomaly === 1) {
      if (!droneState.anomaly.detected) {
        const confidence = data.confidence || 99.9;
        logEvent = { type: 'error', msg: `Anomaly Detected! Confidence: ${confidence}%` };
      }
      droneState.anomaly.detected = true;
      droneState.anomaly.count = data.anomaly_count || 1;
      droneState.anomaly.bbox = data.bbox || { x: 0, y: 0, w: 0, h: 0 };
      droneState.anomaly.confidence = data.confidence || 0;
      droneState.anomaly.type = data.anomaly_type || 'Unknown';
    } else if (data.anomaly === 0) {
      if (droneState.anomaly.detected) {
        logEvent = { type: 'info', msg: 'Anomaly status cleared by AI Worker.' };
      }
      droneState.anomaly = { detected: false, count: 0, bbox: { x: 0, y: 0, w: 0, h: 0 }, confidence: 0, type: 'None' };
    }

    // 4. Map WebRTC Stream URL
    if (data.webrtc_url) {
      if (droneState.webrtc_url !== data.webrtc_url) {
        droneState.webrtc_url = data.webrtc_url;
        logEvent = { type: 'info', msg: `WebRTC stream connected: ${data.webrtc_url}` };
      }
    }

    const payload = JSON.stringify({
      type: 'STATE_UPDATE',
      state: droneState,
      logEvent
    });

    wss.clients.forEach((client) => {
      if (client.readyState === 1 /* WebSocket.OPEN */) {
        client.send(payload);
      }
    });

  } catch (err) {
    console.error("Failed to parse Redis message", err);
  }
});

wss.on('connection', (ws) => {
  console.log('New WebSocket connection established');
  
  // Send initial state to the newly connected client
  ws.send(JSON.stringify({
    type: 'STATE_UPDATE',
    state: droneState
  }));

  ws.on('close', () => {
    console.log('WebSocket connection closed');
  });
});
