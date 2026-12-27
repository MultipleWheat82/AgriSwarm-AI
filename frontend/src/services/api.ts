const API_URL = "http://127.0.0.1:8000";
export interface CropRecommendationItem {
    crop: string;
    probability: number;
}

export interface CropPredictionResponse {
    recommendations: CropRecommendationItem[];
    confidence: number;
    confidence_level: string;
}

export async function checkBackend() {
    const response = await fetch(`${API_URL}/health`);

    if (!response.ok) {
        throw new Error("Backend connection failed");
    }

    return response.json();
}
export async function predictCrop(input: {
    N: number;
    P: number;
    K: number;
    temperature: number;
    humidity: number;
    ph: number;
    rainfall: number;
}): Promise<CropPredictionResponse> {
    const response = await fetch(`${API_URL}/predict-crop`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
    });

    if (!response.ok) {
         const errorData = await response.json();

         throw new Error(
             errorData.detail || "Crop prediction failed"
         );
     }

    return response.json() as Promise<CropPredictionResponse>;
}