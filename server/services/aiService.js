const model = require("../config/gemini");

/**
 * Builds the prompt sent to Gemini based on user inputs from the AI Workout Planner form.
 */
function buildWorkoutPrompt(params) {
  const {
    age,
    gender,
    height,
    weight,
    goal,
    experience,
    location,
    equipment,
    daysPerWeek,
    duration,
    injuries,
    targetMuscleGroups,
  } = params;

  return `You are an expert certified strength & conditioning coach. Generate a personalized weekly workout plan in STRICT JSON format (no markdown, no commentary, JSON only) matching exactly this schema:

{
  "title": "string - catchy plan name, 2-3 words e.g. 'Hypertrophy Alpha'",
  "subtitle": "string - one sentence description of the plan",
  "goal": "string",
  "duration": number (total minutes per session),
  "intensity": "Low" | "Medium" | "High",
  "estCaloriesBurned": number (per session estimate),
  "days": number,
  "blocks": [
    {
      "title": "string e.g. 'Block A: Lower Power'",
      "durationMinutes": number,
      "exercises": [
        {
          "name": "string",
          "target": "string - muscles targeted",
          "sets": number,
          "reps": "string e.g. '8' or '6-8'",
          "restSeconds": number,
          "notes": "string - short form cue, optional"
        }
      ]
    }
  ],
  "cardio": "string - cardio recommendation for the session",
  "stretching": "string - cool down/stretching guidance",
  "nutritionTips": ["string", "string"],
  "recoveryAdvice": ["string", "string"]
}

User profile:
- Age: ${age}
- Gender: ${gender}
- Height: ${height} cm
- Weight: ${weight} kg
- Fitness Goal: ${goal}
- Experience Level: ${experience}
- Workout Location: ${location}
- Equipment Available: ${equipment}
- Days Per Week: ${daysPerWeek}
- Preferred Session Duration: ${duration} minutes
- Injuries/Limitations: ${injuries || "None"}
- Target Muscle Groups: ${targetMuscleGroups || "Full body"}

Rules:
- Tailor exercise selection to available equipment and injuries (avoid contraindicated movements).
- Organize exercises into 2-4 logical blocks (e.g. warm-up, main lifts, accessory, core).
- Keep it realistic for the given session duration.
- Return ONLY valid JSON, no backticks, no explanation text.`;
}

/**
 * Calls Gemini to generate a structured workout plan.
 */
async function generateWorkoutPlan(params) {
  const prompt = buildWorkoutPrompt(params);
  const result = await model.generateContent(prompt);
  const text = result.response.text();

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    // Fallback: try to strip any accidental markdown fences before failing
    const cleaned = text.replace(/```json|```/g, "").trim();
    parsed = JSON.parse(cleaned);
  }

  return parsed;
}

/**
 * Simple AI chat coach - answers a fitness related question given light user context.
 */
async function chatWithCoach(message, userContext = {}) {
  const chatModel = model; // reuse same model instance (json mode not needed here but harmless)
  const prompt = `You are an encouraging, knowledgeable AI fitness coach embedded in a workout app called "AI Workout Planner".
Respond conversationally in plain text (not JSON) with practical, safe fitness/nutrition guidance. Keep answers concise (under 150 words) unless the user asks for detail.

User context: ${JSON.stringify(userContext)}

User message: ${message}`;

  // Use a plain-text generation config for chat (override JSON mime type)
  const { GoogleGenerativeAI } = require("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
  const textModel = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });
  const result = await textModel.generateContent(prompt);
  return result.response.text();
}

module.exports = { generateWorkoutPlan, chatWithCoach };
