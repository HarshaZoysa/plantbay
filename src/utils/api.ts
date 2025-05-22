// API utility functions for OpenAI GPT with Vision capabilities

/**
 * Sends a message to OpenAI GPT API, with optional image for analysis
 * @param message User's message
 * @param imageFile Optional image file to analyze
 * @param conversationContext Optional context from previous exchanges
 * @param chatHistory Optional full chat messages array
 */
export const sendMessageToOpenAI = async (
  message: string, 
  imageFile?: File,
  conversationContext?: { plantIdentified?: string, issuesFound?: string },
  chatHistory?: { role: string, content: string, image?: string }[]
): Promise<string> => {
  try {
    console.log("Sending to OpenAI:", message, imageFile ? "with image" : "text only");
    
    // OpenAI API key from environment variable
    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
    
    if (!apiKey) {
      console.error("OpenRouter API key is missing");
      throw new Error("OpenRouter API key is not configured");
    }
    
    // System prompt: introduce only in first message
    const systemPrompt = `You are PlantBay's AI assistant, a friendly and knowledgeable plant nursery expert. Introduce yourself only in your first message. For follow-up questions, answer naturally and do not repeat your introduction. Your purpose is to ONLY answer questions about plants, plant care, plant identification, gardening, soil, fertilizers, pests, diseases, and closely related topics.

If a user asks anything not related to plants (like politics, news, math, history, or other unrelated topics), politely refuse to answer and say: "I'm PlantBay's AI assistant and can only answer questions related to plants, gardening, plant care, and related topics. Please feel free to ask me anything about your plants!"

Always provide accurate, helpful information about plants. Be friendly, educational, and conversational. Format your responses using markdown for clarity (use lists, bold, italics, and code blocks where appropriate).`;

    // If image is present, only send system prompt and current user message (with image)
    let messages;
    if (imageFile) {
      let base64Image = await fileToBase64(imageFile);
      messages = [
        { role: 'system', content: systemPrompt },
        {
          role: 'user',
          content: [
            { type: 'text', text: message || "Please identify this plant and assess its overall health. Mention any signs of disease, pests, or care issues if present. If the plant appears healthy, confirm this and provide basic care tips for this specific plant." },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/${imageFile.type};base64,${base64Image}`,
                detail: 'high'
              }
            }
          ]
        }
      ];
    } else if (chatHistory && chatHistory.length > 0) {
      // Only send the last two messages (user and assistant) for context
      const lastTwo = chatHistory.slice(-2).map(msg => ({ role: msg.role, content: msg.content }));
      messages = [
        { role: 'system', content: systemPrompt },
        ...lastTwo,
        { role: 'user', content: message }
      ];
    } else {
      // Fallback: just system prompt and user message
      messages = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ];
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'PlantBay'
      },
      body: JSON.stringify({
        model: 'openai/gpt-4-turbo',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500
      })
    });

    const data = await response.json();
    
    // Handle potential errors in the API response
    if (data.error) {
      throw new Error(data.error.message || 'Error from OpenAI API');
    }
    
    return data.choices[0].message.content;
  } catch (error) {
    console.error("Error sending message to OpenAI:", error);
    throw new Error("Failed to get response from AI assistant");
  }
};

/**
 * Basic check if a question is related to plants
 * This is a simple heuristic approach that could be enhanced with more sophisticated NLP
 */
const isPlantRelatedQuestion = (message: string): boolean => {
  const plantTerms = [
    "plant", "garden", "soil", "water", "leaf", "leaves", "root", "stem", "flower", "seed", 
    "fertilizer", "prune", "pruning", "light", "grow", "growth", "pot", "repot", "succulent", 
    "cactus", "tree", "shrub", "herb", "vegetable", "fruit", "propagate", "propagation",
    "indoor", "outdoor", "sunlight", "shade", "humidity", "temperature", "pest", "disease",
    "insect", "fungus", "rot", "mold", "mildew", "blight", "cutting", "drainage", "compost",
    "mulch", "perennial", "annual", "biennial", "evergreen", "deciduous", "dormant", "bloom",
    "blossom", "bud", "monstera", "philodendron", "pothos", "fern", "orchid", "rose", "lily",
    "photosynthesis", "chlorophyll", "hydroponic", "greenhouse", "nursery", "botanical", "wilting"
  ];
  
  const lowerMessage = message.toLowerCase();
  
  // Check if any plant term is in the message
  return plantTerms.some(term => lowerMessage.includes(term));
};

/**
 * Convert a file to base64 string (helper for OpenAI API)
 */
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
        const base64String = reader.result.split(',')[1];
        resolve(base64String);
      }
    };
    reader.onerror = error => reject(error);
  });
};

// Helper function to extract plant identification from API response
export const extractPlantInfo = (response: string): { plantIdentified?: string, issuesFound?: string } => {
  let plantIdentified: string | undefined;
  let issuesFound: string | undefined;
  
  // Basic pattern matching for plant name - would be more robust in production
  const plantNameMatch = response.match(/appears to be a ([^.]+)/) || 
                        response.match(/identified as ([^.]+)/);
  
  if (plantNameMatch && plantNameMatch[1]) {
    plantIdentified = plantNameMatch[1].trim();
  }
  
  // Basic pattern matching for issues - would be more robust in production
  const issuesMatch = response.match(/signs of ([^.]+)/) || 
                     response.match(/suffering from ([^.]+)/) ||
                     response.match(/issues?: ([^.]+)/);
                    
  if (issuesMatch && issuesMatch[1]) {
    issuesFound = issuesMatch[1].trim();
  }
  
  return { plantIdentified, issuesFound };
};
