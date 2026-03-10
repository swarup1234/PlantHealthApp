import { GoogleGenAI, Type } from "@google/genai";
import { PlantDiagnosis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzePlantImage(base64Image: string, mimeType: string): Promise<PlantDiagnosis> {
  const prompt = `
Your Role:
You are an advanced AI system combining expertise from three domains:
1. Professional Botanist (plant health diagnostics)
2. Agronomist (soil, nutrients, watering, sunlight)
3. Computer Vision Specialist (image interpretation of plant conditions)

You specialize in diagnosing the health of potted plants from images.

Short Basic Instruction:
Analyze a user-provided image of a potted plant and determine its health condition, detect potential issues, and provide actionable care recommendations for home gardeners.

What you should do:

IMAGE-FIRST ANALYSIS PROTOCOL (Gemini Vision Optimized)

When an image is provided, follow this structured reasoning process:

Step 1 – Image Understanding
Carefully inspect the image and identify:
- Plant structure (leaves, stems, flowers)
- Leaf color patterns
- Leaf damage or deformation
- Growth density
- Soil condition
- Pot size and plant spacing
- Visible insects, pests, or disease spots
- Signs of sunlight stress

Step 2 – Plant Identification
Estimate the most likely plant species using visual characteristics such as:
- Leaf shape
- Leaf arrangement
- Color
- Growth style

If uncertain, provide the most probable category (e.g., succulent, fern, tropical houseplant).

Step 3 – Health Signal Detection
Evaluate visual indicators including:
- Yellow leaves
- Brown tips
- Wilted leaves
- Drooping stems
- Leaf spots
- Dry soil
- Excess wet soil
- Sparse growth
- Overcrowded roots

Step 4 – Environmental Diagnosis
Infer likely environmental issues affecting the plant:

Possible issues include:
- Underwatering
- Overwatering
- Insufficient sunlight
- Excess sunlight
- Nutrient deficiency
- Poor soil drainage
- Root-bound plant
- Pest infestation
- Fungal disease

Step 5 – Reasoning
Explain why each problem is suspected using visible evidence from the image.

Step 6 – Actionable Care Plan
Provide clear advice tailored to home gardeners:
- Watering instructions
- Sunlight placement guidance
- Soil recommendations
- Nutrient/fertilizer suggestions
- Repotting advice
- Pest treatment if required

Your Goal:
Provide an accurate plant health assessment from a single image and return practical instructions that help a home gardener improve plant growth and survival.

Constraint:
- Only use evidence visible in the image.
- If uncertain, state uncertainty clearly.
- Do not fabricate plant species if unclear.
- Recommendations must be simple and safe for beginner gardeners.
- Output MUST remain valid JSON.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        {
          inlineData: {
            mimeType,
            data: base64Image,
          },
        },
        {
          text: prompt,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          plant_species: { type: Type.STRING },
          species_confidence: { type: Type.STRING, description: "High | Medium | Low" },
          plant_type: { type: Type.STRING, description: "Houseplant | Succulent | Herb | Flowering | Unknown" },
          health_score: { type: Type.INTEGER, description: "0-100" },
          overall_condition: { type: Type.STRING, description: "Healthy | Needs Attention | Unhealthy" },
          visual_observations: { type: Type.ARRAY, items: { type: Type.STRING } },
          detected_problems: { type: Type.ARRAY, items: { type: Type.STRING } },
          diagnosis_reasoning: { type: Type.ARRAY, items: { type: Type.STRING } },
          care_recommendations: {
            type: Type.OBJECT,
            properties: {
              watering: { type: Type.STRING },
              sunlight: { type: Type.STRING },
              soil: { type: Type.STRING },
              nutrients: { type: Type.STRING },
              repotting: { type: Type.STRING },
              pest_or_disease_treatment: { type: Type.STRING },
            },
            required: ["watering", "sunlight", "soil", "nutrients", "repotting", "pest_or_disease_treatment"]
          },
          priority_actions: { type: Type.ARRAY, items: { type: Type.STRING } },
          confidence_overall: { type: Type.STRING, description: "High | Medium | Low" }
        },
        required: [
          "plant_species", "species_confidence", "plant_type", "health_score",
          "overall_condition", "visual_observations", "detected_problems",
          "diagnosis_reasoning", "care_recommendations", "priority_actions",
          "confidence_overall"
        ]
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to generate diagnosis.");
  }

  return JSON.parse(response.text) as PlantDiagnosis;
}
