import { GoogleGenAI } from "@google/genai";
import { Order } from "../types";

// Initialize API client
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const geminiService = {
  /**
   * Generates a business insight report based on current orders.
   */
  generateInsights: async (orders: Order[]): Promise<string> => {
    if (!apiKey) {
      return "API Key is missing. Please configure process.env.API_KEY to use AI features.";
    }

    // Minimize token usage by sending a summarized version of data
    const ordersSummary = orders.map(o => ({
      location: o.location,
      total: o.totalAmount,
      status: o.status,
      items: o.items.map(i => `${i.productName} (x${i.quantity})`).join(', ')
    }));

    const prompt = `
      You are an AI business analyst for "Ponimo Kids Wear" in Kerala.
      Analyze the following recent order data:
      ${JSON.stringify(ordersSummary, null, 2)}

      Please provide a concise Markdown report covering:
      1. **Sales Trend**: General sentiment of sales volume.
      2. **Top Performing Location**: Which area in Kerala is ordering the most?
      3. **Inventory Alert**: Which specific items are being ordered in high quantities?
      4. **Actionable Advice**: One specific tip for the sales team.
      
      Keep it professional and brief.
    `;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      
      return response.text || "No insights generated.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Failed to generate insights. Please try again later.";
    }
  },

  /**
   * Generates a professional order confirmation message for WhatsApp.
   */
  generateWhatsAppMessage: async (order: Order): Promise<string> => {
    if (!apiKey) return "Error: No API Key";

    const prompt = `
      Write a friendly and professional WhatsApp message to customer "${order.customerName}" from "Ponimo Kids Wear".
      Confirming order #${order.id} with total amount ₹${order.totalAmount}.
      Items: ${order.items.map(i => i.productName).join(', ')}.
      Status: ${order.status}.
      Keep it short, use emojis suitable for kids wear brand.
    `;

    try {
       const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text || "";
    } catch (error) {
      return `Hello ${order.customerName}, thank you for your order #${order.id} with Ponimo Kids Wear! Total: ₹${order.totalAmount}.`;
    }
  }
};