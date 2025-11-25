// Prediction Tracking System
// Tracks predictions and outcomes for calculating prevented outages

export interface PredictionRecord {
  id: string;
  section: string;
  timestamp: string;
  riskScore: number;
  predictedOutage: number; // 0 or 1
  actualOutage?: number; // 0 or 1, set later when outcome is known
  preventiveActionTaken?: boolean;
  notes?: string;
}

const STORAGE_KEY = 'kerarapon_predictions';

// Get all stored predictions
export function getStoredPredictions(): PredictionRecord[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.error('Error reading predictions from storage:', err);
    return [];
  }
}

// Save a new prediction
export function savePrediction(prediction: Omit<PredictionRecord, 'id' | 'timestamp'>): string {
  const id = `pred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const record: PredictionRecord = {
    ...prediction,
    id,
    timestamp: new Date().toISOString()
  };
  
  const existing = getStoredPredictions();
  existing.push(record);
  
  // Keep only last 1000 records to avoid storage bloat
  const trimmed = existing.slice(-1000);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    return id;
  } catch (err) {
    console.error('Error saving prediction to storage:', err);
    return id;
  }
}

// Update a prediction with outcome data
export function updatePredictionOutcome(
  id: string,
  actualOutage: number,
  preventiveActionTaken?: boolean,
  notes?: string
): boolean {
  const predictions = getStoredPredictions();
  const index = predictions.findIndex(p => p.id === id);
  
  if (index === -1) return false;
  
  predictions[index].actualOutage = actualOutage;
  if (preventiveActionTaken !== undefined) {
    predictions[index].preventiveActionTaken = preventiveActionTaken;
  }
  if (notes) {
    predictions[index].notes = notes;
  }
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(predictions));
    return true;
  } catch (err) {
    console.error('Error updating prediction:', err);
    return false;
  }
}

// Calculate prevented outages from historical data
export function calculatePreventedOutages(): {
  total: number;
  highRiskPredictions: number;
  actualOutages: number;
  withPreventiveAction: number;
} {
  const predictions = getStoredPredictions();
  
  // Filter predictions with known outcomes
  const withOutcomes = predictions.filter(p => p.actualOutage !== undefined);
  
  const highRiskPredictions = withOutcomes.filter(p => p.riskScore >= 0.60).length;
  const actualOutages = withOutcomes.filter(p => p.actualOutage === 1).length;
  const withPreventiveAction = withOutcomes.filter(
    p => p.preventiveActionTaken === true && p.actualOutage === 0
  ).length;
  
  // Prevented outages = high-risk predictions where no outage occurred (especially with preventive action)
  const prevented = highRiskPredictions - actualOutages;
  
  return {
    total: Math.max(0, prevented),
    highRiskPredictions,
    actualOutages,
    withPreventiveAction
  };
}

// Get recent predictions (last N hours)
export function getRecentPredictions(hours: number = 24): PredictionRecord[] {
  const predictions = getStoredPredictions();
  const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
  return predictions.filter(p => p.timestamp >= cutoff);
}

// Clear all stored predictions (for testing/reset)
export function clearAllPredictions(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Error clearing predictions:', err);
  }
}

