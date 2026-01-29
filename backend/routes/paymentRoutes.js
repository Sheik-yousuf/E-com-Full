const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const auth = require('../middleware/authMiddleware');
const router = express.Router();

// Check if Razorpay keys are valid
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

console.log('Razorpay Key ID:', RAZORPAY_KEY_ID ? 'Present' : 'Missing');
console.log('Razorpay Key Secret:', RAZORPAY_KEY_SECRET ? 'Present' : 'Missing');

// Validate key format
const isValidKey = (key) => {
  return key && key.startsWith('rzp_');
};

let razorpay;
let useMockMode = false;

// Initialize Razorpay or use mock mode
if (isValidKey(RAZORPAY_KEY_ID) && RAZORPAY_KEY_SECRET) {
  try {
    razorpay = new Razorpay({
      key_id: RAZORPAY_KEY_ID,
      key_secret: RAZORPAY_KEY_SECRET
    });
    console.log('✅ Razorpay initialized successfully');
    console.log('🔑 Using Razorpay Key ID:', RAZORPAY_KEY_ID.substring(0, 10) + '...');
  } catch (error) {
    console.error('❌ Error initializing Razorpay:', error.message);
    useMockMode = true;
  }
} else {
  console.log('⚠️ Using MOCK mode - Invalid or missing Razorpay keys');
  useMockMode = true;
}

// Helper function to create mock order
const createMockOrder = (amount, currency) => {
  const mockOrderId = `mock_order_${Date.now()}`;
  return {
    id: mockOrderId,
    entity: 'order',
    amount: Math.round(amount * 100),
    amount_paid: 0,
    amount_due: Math.round(amount * 100),
    currency: currency,
    receipt: `mock_receipt_${Date.now()}`,
    status: 'created',
    attempts: 0,
    notes: {},
    created_at: Date.now()
  };
};

// Create Razorpay order
router.post('/create-order', auth, async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt, notes } = req.body;

    console.log(`💰 Creating ${useMockMode ? 'MOCK ' : ''}order with amount:`, amount);

    if (!amount || amount <= 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Valid amount is required' 
      });
    }

    // Use mock mode if Razorpay not available
    if (useMockMode || !razorpay) {
      console.log('🎭 Using mock Razorpay response');
      const mockOrder = createMockOrder(amount, currency);
      
      return res.json({
        success: true,
        orderId: mockOrder.id,
        amount: mockOrder.amount,
        currency: mockOrder.currency,
        key: RAZORPAY_KEY_ID || 'mock_key',
        mock: true,
        message: 'Mock payment mode active. Use test cards in production.'
      });
    }

    // Create real Razorpay order
    const options = {
      amount: Math.round(amount * 100), // Convert to paise
      currency,
      receipt: receipt || `receipt_${Date.now()}`,
      notes: notes || {},
      payment_capture: 1 // Auto-capture payments
    };

    console.log('📋 Razorpay options:', options);

    const order = await razorpay.orders.create(options);
    
    console.log('✅ Razorpay order created:', order.id);
    
    res.json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: RAZORPAY_KEY_ID,
      mock: false
    });
  } catch (error) {
    console.error('❌ Error creating order:', error);
    
    // If authentication fails, fallback to mock mode
    if (error.statusCode === 401 || error.error?.code === 'BAD_REQUEST_ERROR') {
      console.log('🔐 Authentication failed, switching to mock mode');
      
      const mockOrder = createMockOrder(req.body.amount, req.body.currency || 'INR');
      
      return res.json({
        success: true,
        orderId: mockOrder.id,
        amount: mockOrder.amount,
        currency: mockOrder.currency,
        key: 'mock_key',
        mock: true,
        message: 'Razorpay authentication failed. Using mock mode.'
      });
    }
    
    res.status(500).json({ 
      success: false,
      message: 'Error creating payment order',
      error: error.message,
      code: error.error?.code,
      description: error.error?.description
    });
  }
});

// Verify payment
router.post('/verify-payment', auth, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = req.body;

    console.log('🔍 Verifying payment for order:', razorpay_order_id);

    // Handle mock payments
    if (razorpay_order_id?.startsWith('mock_')) {
      console.log('🎭 Mock payment verified');
      
      // Create order in database
      const order = new Order({
        userId: req.userId,
        ...orderData,
        paymentId: razorpay_payment_id || `mock_pay_${Date.now()}`,
        orderId: razorpay_order_id,
        paymentMethod: orderData.paymentMethod || 'Razorpay',
        paymentStatus: 'paid',
        status: 'processing',
        mockPayment: true
      });

      await order.save();

      return res.json({
        success: true,
        message: 'Mock payment verified successfully',
        order,
        mock: true
      });
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ 
        success: false,
        message: 'Payment verification failed: Missing parameters' 
      });
    }

    // Verify signature for real payments
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac('sha256', RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Create order in database
      const order = new Order({
        userId: req.userId,
        ...orderData,
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        paymentMethod: orderData.paymentMethod || 'Razorpay',
        paymentStatus: 'paid',
        status: 'processing'
      });

      await order.save();

      res.json({
        success: true,
        message: 'Payment verified successfully',
        order
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment verification failed: Invalid signature'
      });
    }
  } catch (error) {
    console.error('❌ Error verifying payment:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error verifying payment',
      error: error.message 
    });
  }
});

// Test endpoint to check Razorpay connection
router.get('/test', (req, res) => {
  res.json({
    success: true,
    razorpay: razorpay ? 'Initialized' : 'Not initialized',
    hasKeys: !!(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Test endpoint
router.get('/test', (req, res) => {
  res.json({
    success: true,
    razorpay: razorpay ? 'Initialized' : 'Not initialized',
    useMockMode: useMockMode,
    hasValidKeys: !!(isValidKey(RAZORPAY_KEY_ID) && RAZORPAY_KEY_SECRET),
    keyIdPrefix: RAZORPAY_KEY_ID ? RAZORPAY_KEY_ID.substring(0, 10) + '...' : 'Missing',
    environment: process.env.NODE_ENV || 'development',
    message: useMockMode ? 'Using mock payment mode' : 'Using real Razorpay'
  });
});

module.exports = router;