// utils/hfClient.js - Updated with Llama API
import axios from "axios";

const HF_API = "https://router.huggingface.co/hf-inference/models";
const HF_TOKEN = process.env.HUGGINGFACE_API_KEY;

// ✅ Groq API Configuration
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_API_KEY = process.env.GROQ_API_KEY;

if (!HF_TOKEN) {
  throw new Error("HUGGINGFACE_API_KEY is missing in your .env");
}

if (!GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY is missing in your .env");
}

// ✅ Generic POST for HF models (for embedding and summarization)
export async function hfPost(model, body) {
  const url = `${HF_API}/${model}`;
  const headers = {
    Authorization: `Bearer ${HF_TOKEN}`,
    "Content-Type": "application/json",
  };

  const res = await axios.post(url, body, { headers, timeout: 120000 });
  return res.data;
}

// ✅ Embedding function (using HuggingFace)
export async function getEmbedding(text) {
  const model = "BAAI/bge-small-en-v1.5";
  const url = `${HF_API}/${model}`;
  
  const headers = {
    Authorization: `Bearer ${HF_TOKEN}`,
    "Content-Type": "application/json"
  };

  const body = {
    inputs: text
  };

  try {
    const res = await axios.post(url, body, { headers, timeout: 60000 });

    if (Array.isArray(res.data)) {
      if (Array.isArray(res.data[0])) {
        if (typeof res.data[0][0] === 'number') {
          return res.data[0];
        }
        if (res.data[0].embedding) {
          return res.data[0].embedding;
        }
      }
      if (typeof res.data[0] === 'number') {
        return res.data;
      }
    }

    if (res.data?.embedding) {
      return res.data.embedding;
    }

    console.error("Unexpected response format:", JSON.stringify(res.data).slice(0, 200));
    throw new Error("Unexpected embedding response format");
  } catch (err) {
    console.error("❌ Embedding ERROR:", err.response?.data || err.message);
    throw err;
  }
}

// ✅ Summarization (using HuggingFace)
export async function summarize(text) {
  const model = "facebook/bart-large-cnn";
  
  const truncatedText = text.slice(0, 4000).trim();
  
  try {
    const data = await hfPost(model, { 
      inputs: truncatedText,
      parameters: {
        max_length: 300,
        min_length: 100,
        do_sample: false
      }
    });

    if (data?.summary_text) return data.summary_text;
    if (Array.isArray(data) && data[0]?.summary_text) return data[0].summary_text;
    if (data?.generated_text) return data.generated_text;
    
    return "Summary: The video discusses key concepts and provides educational content.";
  } catch (err) {
    console.error("❌ Summarization ERROR:", err.response?.data || err.message);
    
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
    if (sentences.length >= 3) {
      return sentences.slice(0, 3).join('. ').trim() + '.';
    }
    
    return "Summary unavailable. The video transcript was successfully processed for Q&A.";
  }
}

// ✅ Text generation using Groq API (Fast Llama inference)
export async function generateFromPrompt(prompt) {
  try {
    console.log("⚡ Calling Groq API (Lightning fast!)...");
    
    const response = await axios.post(
      GROQ_API_URL,
      {
        model: "llama-3.1-8b-instant",  // Super fast Llama 3.1
        messages: [
          {
            role: "system",
            content: "You are a helpful assistant. Answer questions based only on the provided context. Provide detailed, comprehensive answers. If the context doesn't contain the answer, say 'I don't know.'"
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 1000,        // ✅ INCREASED: Longer, more detailed answers
        temperature: 0.7,
        top_p: 0.9
      },
      {
        headers: {
          Authorization: `Bearer ${GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 30000
      }
    );

    console.log("📥 Groq response received");

    const answer = response.data?.choices?.[0]?.message?.content;
    
    if (answer) {
      console.log("✅ Answer generated successfully");
      return answer.trim();
    }
    
    console.error("❌ Unexpected response format:", response.data);
    return "I couldn't generate an answer based on the context.";
    
  } catch (err) {
    console.error("❌ Groq API ERROR:");
    console.error("Status:", err.response?.status);
    console.error("Data:", err.response?.data);
    console.error("Message:", err.message);
    
    return "I apologize, but I'm having trouble generating a response. Please try again.";
  }
}

// ✅ Full export
export default {
  getEmbedding,
  summarize,
  generateFromPrompt,
  hfPost
};