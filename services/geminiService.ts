import { GoogleGenAI, Schema, Type } from "@google/genai";
import { Opportunity, OpportunityType } from "../types";
import { generateSmartLink } from "../utils/linkGenerator";

// List of targeted platforms for the prompt
const TARGET_PLATFORMS = `
1. Internshala, 2. Naukri, 3. LinkedIn, 4. Unstop, 5. Foundit, 
6. Freshersworld, 7. Instahyre, 8. Wellfound, 9. GeeksForGeeks, 
10. HackerRank, 11. Devfolio, 12. NPTEL, 13. Cutshort, 
14. Google Books, 15. Google Scholar
`;

export const generateOpportunities = async (resumeText: string, isPro: boolean = false): Promise<Opportunity[]> => {
  // Safe access to API Key preventing "process is not defined" error in browsers
  const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : '';
  
  if (!apiKey) {
    console.warn("No API Key found. Ensure process.env.API_KEY is set.");
    return []; 
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    // Pro users get more results
    const countInstruction = isPro 
      ? "Generate 6 matches/category + 3 learning resources." 
      : "Generate 2 matches/category + 2 learning resources.";

    // 🔥 STRICT RECRUITER PROMPT WITH VALIDATION
    const prompt = `
      ROLE: You are a STRICT Senior Technical Recruiter at a top tech firm.
      ANALYZE RESUME TEXT: """${resumeText.slice(0, 3000)}..."""

      🚨 STEP 1: VALIDATION (CRITICAL) 🚨
      Analyze the input text. Does it look like a Resume/CV?
      - A valid resume MUST contain sections like: Education, Skills, Experience, Projects, Contact Info.
      - If the text is random (e.g., a recipe, a story, simple code, gibberish, or just a filename), **STOP IMMEDIATELY**.
      - In case of INVALID resume, return a SINGLE item in the array with:
        - title: "Invalid Resume Detected"
        - companyOrOrganizer: "System Check"
        - type: "Event"
        - analysis: "The uploaded file content does not resemble a professional resume. It lacks standard sections like Education or Skills. Please upload a proper CV."
        - matchScore: 0
        - isVerified: false
        - isFakeOfferLikely: false
        - platform: "System"

      🚨 STEP 2: OPPORTUNITY MATCHING (Only if Valid) 🚨
      If text IS a resume, find opportunities from these specific sources: ${TARGET_PLATFORMS}.
      ${countInstruction}

      ATTITUDE & ANALYSIS GUIDELINES:
      1. **Be Critical:** If skills are basic (e.g., simple To-Do apps), do not suggest Senior roles.
      2. **Strict Scoring:** Be harsh. Only give >90% for perfect matches. Average should be 60-75%.
      3. **Deep Dive Analysis (Actionable Feedback):** In the 'analysis' field, provide specific, harsh, yet constructive feedback:
         - **Projects:** Critique project complexity. If projects are generic (e.g., "To-Do List", "Weather App"), explicitly state: "Projects lack complexity. Consider adding backend integration, auth, or cloud deployment."
         - **Soft Skills:** Check for evidence of soft skills. If keywords like "Led", "Mentored", "Presented" are missing, state: "Resume lacks evidence of leadership or communication skills."
         - **Skill Gaps:** Mention specific missing skills required for the role (e.g., "Matched for Frontend, but missing Unit Testing experience").

      4. **Safety Check (Fake/Spam Detection):**
         - Set 'isVerified' = true ONLY for well-known, reputable companies (e.g. Google, Microsoft, Unicorn Startups).
         - Set 'isFakeOfferLikely' = true for suspicious listings (e.g., "Training Fee", "Unpaid Internship with Certificate only", "Registration Fee Required", or vague "Campus Ambassador" roles).

      OUTPUT RULES:
      - JSON Only.
      - Do NOT generate URLs (we handle that).
      - Provide 'Title', 'Company', 'Platform', 'Analysis', 'Location', 'MatchScore', 'isVerified', 'isFakeOfferLikely'.
    `;

    const responseSchema: Schema = {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          companyOrOrganizer: { type: Type.STRING },
          type: { type: Type.STRING, enum: [
            OpportunityType.INTERNSHIP, 
            OpportunityType.HACKATHON, 
            OpportunityType.EVENT, 
            OpportunityType.JOB, 
            OpportunityType.LEARNING
          ] },
          location: { type: Type.STRING },
          matchScore: { type: Type.INTEGER },
          description: { type: Type.STRING },
          isVerified: { 
            type: Type.BOOLEAN, 
            description: "True if the company is a known, reputable brand or verifiable entity." 
          },
          isFakeOfferLikely: { 
            type: Type.BOOLEAN, 
            description: "True if the offer mentions training fees, unpaid work with certificates only, or looks like a scam." 
          },
          estReplyTime: { type: Type.STRING },
          analysis: { type: Type.STRING },
          platform: { type: Type.STRING }
        },
        required: ["title", "companyOrOrganizer", "type", "matchScore", "platform", "analysis", "isVerified", "isFakeOfferLikely"]
      }
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.3 // Low temp for strictness
      }
    });

    if (response.text) {
      const rawData = JSON.parse(response.text);
      return rawData.map((item: any, index: number) => ({
        ...item,
        id: `ai-${Date.now()}-${index}`,
        // ✅ Apply Smart Link Generator Here
        applyLink: generateSmartLink(item.platform, item.title, item.companyOrOrganizer || "") 
      }));
    }
    return [];
  } catch (error) {
    console.error("AI Error:", error);
    return [];
  }
};