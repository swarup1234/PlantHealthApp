export interface PlantDiagnosis {
  plant_species: string;
  species_confidence: "High" | "Medium" | "Low";
  plant_type: "Houseplant" | "Succulent" | "Herb" | "Flowering" | "Unknown";
  health_score: number;
  overall_condition: "Healthy" | "Needs Attention" | "Unhealthy";
  visual_observations: string[];
  detected_problems: string[];
  diagnosis_reasoning: string[];
  care_recommendations: {
    watering: string;
    sunlight: string;
    soil: string;
    nutrients: string;
    repotting: string;
    pest_or_disease_treatment: string;
  };
  priority_actions: string[];
  confidence_overall: "High" | "Medium" | "Low";
}
