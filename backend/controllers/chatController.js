import { GoogleGenerativeAI } from '@google/generative-ai';

// @desc    Process chat messages using Gemini API
// @route   POST /api/chat
// @access  Public
export const processChat = async (req, res) => {
  const { message } = req.body;

  if (!message) {
      return res.status(400).json({ message: 'Message is required' });
  }

  try {
    // Quick local parser for actionable commands to avoid external API dependency
    const lowerMsg = message.toString().toLowerCase();

    // If user asks for help/capabilities, return a structured capabilities response
    if (/\b(help|what can you do|capabilit|abilities)\b/i.test(lowerMsg)) {
      const reply = "I can help with the shopping flow — open product details, add items to your cart, and navigate pages. Examples: 'Open product 4', 'Add product 4 to cart', 'Go to /checkout'.";
      return res.json({ reply, actions: [{ type: 'showCapabilities' }] });
    }
    const openMatch = lowerMsg.match(/open product (\d+)/i) || lowerMsg.match(/view product (\d+)/i);
    const addMatch = lowerMsg.match(/add (?:product )?(\d+) to cart/i) || lowerMsg.match(/add to cart(?: product)? (\d+)/i);
    if (openMatch || addMatch) {
      const actions = [];
      if (openMatch) {
        const id = Number(openMatch[1]);
        actions.push({ type: 'openProduct', productId: id });
      }
      if (addMatch) {
        const id = Number(addMatch[1]);
        actions.push({ type: 'addToCart', productId: id, qty: 1 });
      }
      const replyParts = [];
      if (openMatch) replyParts.push(`Opening product ${openMatch[1]}`);
      if (addMatch) replyParts.push(`Adding product ${addMatch[1]} to your cart`);
      return res.json({ reply: replyParts.join('. '), actions });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'fake_key_for_build');
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Instruction: try to return a JSON object only. Example:
    // { "reply": "Here is my short answer.", "actions": [{"type":"navigate","to":"/product/3"},{"type":"addToCart","productId":3,"qty":1}] }
    // If no action is required, return { "reply": "...", "actions": [] }
    const systemInstruction = `You are a helpful customer support and sales assistant for an e-commerce store called ShopSmart AI. Reply concisely and when appropriate include an \"actions\" array so the frontend can perform UI actions. ALWAYS output valid JSON only, with two keys: \"reply\" (string) and \"actions\" (array). Actions may include: {type: \"navigate\", to: string}, {type: \"addToCart\", productId: number, qty: number}, {type: \"openProduct\", productId: number}. Example output: {"reply":"Added to cart","actions":[{"type":"addToCart","productId":3,"qty":1}]}\nUser asks: ${message}`;

    const result = await model.generateContent(systemInstruction);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON returned by the model. If parsing fails, fall back to plain text reply.
    try {
      const parsed = JSON.parse(text);
      // Validate structure
      if (typeof parsed.reply === 'string' && Array.isArray(parsed.actions)) {
        return res.json(parsed);
      }
    } catch (err) {
      // ignore JSON parse error and fall through to return text
    }

    // Fallback: return the model raw text as reply with no actions
    res.json({ reply: text, actions: [] });
  } catch (error) {
    console.error('Gemini API Error:', error?.message || error);
    // Fallback friendly response so frontend doesn't show a generic connection error
    return res.json({ reply: "Sorry, the external AI service is currently unavailable. I can still open products or add items to your cart if you ask me to (for example: 'Open product 4' or 'Add product 4 to cart').", actions: [] });
  }
};
