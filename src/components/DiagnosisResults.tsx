import React from 'react';
import { PlantDiagnosis } from '../types';
import { Leaf, AlertTriangle, CheckCircle, Info, Droplets, Sun, Sprout, TestTube, ArrowRight } from 'lucide-react';

interface DiagnosisResultsProps {
  diagnosis: PlantDiagnosis;
  imageUrl: string;
}

export function DiagnosisResults({ diagnosis, imageUrl }: DiagnosisResultsProps) {
  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 50) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  const conditionColor = getHealthColor(diagnosis.health_score);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="md:col-span-1">
          <img 
            src={imageUrl} 
            alt="Analyzed plant" 
            className="w-full h-48 object-cover rounded-2xl shadow-sm"
          />
        </div>
        <div className="md:col-span-2 flex flex-col justify-center space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                {diagnosis.plant_type}
              </span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${conditionColor}`}>
                {diagnosis.overall_condition}
              </span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              {diagnosis.plant_species}
              {diagnosis.species_confidence === 'High' && (
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              )}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-slate-100 h-3 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full ${
                  diagnosis.health_score >= 80 ? 'bg-emerald-500' : 
                  diagnosis.health_score >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                }`}
                style={{ width: `${diagnosis.health_score}%` }}
              />
            </div>
            <span className="text-lg font-bold text-slate-700 w-12 text-right">
              {diagnosis.health_score}%
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Observations & Problems */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Detected Issues
            </h3>
            {diagnosis.detected_problems.length > 0 ? (
              <ul className="space-y-3">
                {diagnosis.detected_problems.map((problem, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700 bg-amber-50/50 p-3 rounded-xl">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 p-4 rounded-xl">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">No major issues detected!</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" />
              Diagnosis Reasoning
            </h3>
            <ul className="space-y-3">
              {diagnosis.diagnosis_reasoning.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-600 text-sm">
                  <ArrowRight className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Care Recommendations */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl p-6 shadow-md text-white">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-400" />
              Care Recommendations
            </h3>
            
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500/20 rounded-lg shrink-0">
                  <Droplets className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-300 mb-1">Watering</h4>
                  <p className="text-sm text-slate-100 leading-relaxed">{diagnosis.care_recommendations.watering}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-amber-500/20 rounded-lg shrink-0">
                  <Sun className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-300 mb-1">Sunlight</h4>
                  <p className="text-sm text-slate-100 leading-relaxed">{diagnosis.care_recommendations.sunlight}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-500/20 rounded-lg shrink-0">
                  <Sprout className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-300 mb-1">Soil & Repotting</h4>
                  <p className="text-sm text-slate-100 leading-relaxed">{diagnosis.care_recommendations.soil}</p>
                  <p className="text-sm text-slate-300 mt-1 italic">{diagnosis.care_recommendations.repotting}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-purple-500/20 rounded-lg shrink-0">
                  <TestTube className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-300 mb-1">Nutrients & Treatment</h4>
                  <p className="text-sm text-slate-100 leading-relaxed">{diagnosis.care_recommendations.nutrients}</p>
                  {diagnosis.care_recommendations.pest_or_disease_treatment && (
                    <p className="text-sm text-rose-300 mt-1">{diagnosis.care_recommendations.pest_or_disease_treatment}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {diagnosis.priority_actions.length > 0 && (
            <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100">
              <h3 className="text-sm font-bold text-emerald-800 uppercase tracking-wider mb-3">
                Priority Actions
              </h3>
              <ul className="space-y-2">
                {diagnosis.priority_actions.map((action, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-emerald-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-emerald-200 flex items-center justify-center text-xs shrink-0">
                      {idx + 1}
                    </div>
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
