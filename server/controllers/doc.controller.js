import Diagnosis from '../models/Diagnosis.js';
import dotenv from 'dotenv';

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1';

// Mirror frontend QUESTIONS
const QUESTION_BANK = {
  status: "Status Check: So about that relationship status: complicated, taken, or accepting auditions?",
  symptoms: "Symptom Check: Reflecting on previous Feb. 14 celebrations, what symptom predominates?",
  vitamin: "Vitamin Choice: Based off your history of, or current entanglements, what is the missing ingredient?",
  transplant: "Transplant Criteria: When picking a partner, what is the priority and why?",
  history: "Endurance Check: Longest duration stayed locked in?",
  allergy: "Allergy Test: Which red flags cause immediate cardiac arrest?",
  postop: "Post-Op Report: Most unhinged thing done for love and shame score?",
  consultant: "Consultant Selection: Which specialist should interpret your heart?"
};

export const processDiagnosis = async (req, res) => {
  const { name, gender, answers } = req.body;

  console.log("🚀 Processing Diagnosis for:", name);

  try {
    // 🔥 NEW: Map the array from frontend back to the keys your prompt expects
    const formattedHistory = Object.keys(QUESTION_BANK)
      .map((key, index) => {
        const questionText = QUESTION_BANK[key];
        // Since answers is an array from the frontend, we access by index
        const answerText = answers?.[index]?.answer || "No response provided";

        return `
${index + 1}. ${questionText}
Patient Response: ${answerText}
Psychological Lens: ${
          key === "status" ? "Relationship pattern & commitment style" :
          key === "symptoms" ? "Emotional response pattern" :
          key === "vitamin" ? "Core unmet need / love language" :
          key === "transplant" ? "Partner selection bias & value hierarchy" :
          key === "history" ? "Attachment endurance & stability capacity" :
          key === "allergy" ? "Boundary awareness & trauma triggers" :
          key === "postop" ? "Impulsivity, shame tolerance & emotional regulation" :
          key === "consultant" ? "Preferred feedback intensity" : ""
        }
`;
      })
      .join("\n");

    // Determine roast intensity dynamically from the last answer in the array
    const consultantChoice = answers?.[7]?.answer?.toLowerCase() || "";
    let roastTone = "balanced";
    if (consultantChoice.includes("savage")) roastTone = "savage";
    if (consultantChoice.includes("gentle")) roastTone = "gentle";
    if (consultantChoice.includes("chaotic")) roastTone = "chaotic";

    const prompt = `
You are Cupid MD, an intelligent, dramatic Nigerian Love Doctor with deep psychological insight.

You are diagnosing a patient's romantic behavioural patterns.

========================
PATIENT DETAILS
========================

Name: ${name}
Gender: ${gender}
Preferred Roast Tone: ${roastTone}

========================
ROMANTIC PSYCHOLOGICAL REPORT
========================

${formattedHistory}

========================
INSTRUCTIONS
========================

1️⃣ DIAGNOSIS

Create a FAKE but highly realistic medical-sounding condition.

Rules:
- MUST be 3–5 words only.
- Must sound clinically believable.
- Must reflect a RECURRING pattern seen across multiple dimensions.
- Must be witty, layered, intelligent.
- May include subtle Nigerian cultural flavor.
- Do NOT exceed 5 words.

2️⃣ ROAST

Write a personality-centric romantic roast.

Tone Guidance:
- If tone is "gentle" → insightful but soft.
- If tone is "balanced" → witty but professional.
- If tone is "savage" → sharper observations but still intelligent.
- If tone is "chaotic" → dramatic Lagos therapist energy.

Rules:
- 4–5 sentences.
- Think as deeply and skilled as possible, be on your best form.
- Do NOT restate answers directly, rather make a roast diagnosis in a direction that subtly hints at the answers supplied.
- Subtly reference tendencies.
- Add light Nigerian flavor (Pidgin touches allowed).
- No vulgarity.
- No appearance insults.
- End with an extra sentence of a short Valentine greeting tailored to their personality.

========================

Return ONLY raw JSON:

{
  "diagnosis": "3-5 word condition",
  "roast": "Full personality-based roast paragraph"
}

No markdown.
No explanations.
No commentary.
`;

    const response = await fetch(
      `${GEMINI_BASE_URL}/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) throw new Error(JSON.stringify(data));

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("No text returned from Gemini");

    const first = text.indexOf('{');
    const last = text.lastIndexOf('}');
    if (first === -1 || last === -1) throw new Error("Invalid JSON returned");

    const aiData = JSON.parse(text.slice(first, last + 1));

    const saved = await Diagnosis.create({
      name,
      gender,
      ...aiData
    });

    console.log("✅ Diagnosis successful");
    return res.json(saved);

  } catch (err) {
    console.error("❌ API ERROR:", err.message);

    const fallback = {
      diagnosis: "Acute Romantic Server Disorder",
      roast: `${name}, even advanced AI needed a small emotional break after reviewing your love history. Reduce emotional overspending and stop investing in people that have not submitted application form. Happy Valentine — may your next attachment be emotionally solvent.`
    };

    return res.json(fallback);
  }
};

export const getStats = async (req, res) => {
  try {
    const count = await Diagnosis.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};