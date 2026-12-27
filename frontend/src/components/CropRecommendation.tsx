import { useState } from "react";
import { predictCrop } from "../services/api";

function CropRecommendation() {

    const [formData, setFormData] = useState({
        N: 90,
        P: 42,
        K: 43,
        temperature: 20.87,
        humidity: 82,
        ph: 6.5,
        rainfall: 202.93
    });

    const [recommendations, setRecommendations] = useState<
        { crop: string; probability: number }[]
    >([]);
    const [confidence, setConfidence] = useState<number | null>(null);
    const [confidenceLevel, setConfidenceLevel] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: Number(value)
        });
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setLoading(true);
        setError("");
        setRecommendations([]);
        setConfidence(null);
        setConfidenceLevel("");

        try {
            const result = await predictCrop(formData);
            setRecommendations(result.recommendations);
            setConfidence(result.confidence);
            setConfidenceLevel(result.confidence_level);
        } catch (error) {
             if (error instanceof Error) {
                 setError(error.message);
             } else {
                 setError("An unexpected error occurred.");
             }
         } finally {
            setLoading(false);
        }
    }

    return (
        <section className="crop-recommendation">

            <div className="crop-header">
                <p className="eyebrow">MACHINE LEARNING MODULE</p>
                <h2>Crop Recommendation</h2>
                <p>Enter soil and environmental conditions to explore crop predictions.</p>
            </div>

            <form onSubmit={handleSubmit} className="crop-form">

                <div className="crop-input-grid">

                    <div className="input-group">
                        <label>Nitrogen (N)</label>
                        <input
                             type="number"
                             name="N"
                             min="0"
                             max="140"
                             value={formData.N}
                             onChange={handleChange}
                             required
                         />
                    </div>

                    <div className="input-group">
                        <label>Phosphorus (P)</label>
                        <input
                             type="number"
                             name="P"
                             min="5"
                             max="145"
                             value={formData.P}
                             onChange={handleChange}
                             required
                         />
                    </div>

                    <div className="input-group">
                        <label>Potassium (K)</label>
                        <input
                             type="number"
                             name="K"
                             min="5"
                             max="205"
                             value={formData.K}
                             onChange={handleChange}
                             required
                         />
                    </div>

                    <div className="input-group">
                        <label>Temperature (°C)</label>
                        <input
                             type="number"
                             name="temperature"
                             min="8.8"
                             max="43.7"
                             step="any"
                             value={formData.temperature}
                             onChange={handleChange}
                             required
                         />
                    </div>

                    <div className="input-group">
                        <label>Humidity (%)</label>
                        <input
                             type="number"
                             name="humidity"
                             min="14.2"
                             max="100"
                             step="any"
                             value={formData.humidity}
                             onChange={handleChange}
                             required
                         />
                    </div>

                    <div className="input-group">
                        <label>Soil pH</label>
                        <input
                             type="number"
                             name="ph"
                             min="3.5"
                             max="9.94"
                             step="any"
                             value={formData.ph}
                             onChange={handleChange}
                             required
                         />
                    </div>

                    <div className="input-group">
                        <label>Rainfall (mm)</label>
                        <input
                             type="number"
                             name="rainfall"
                             min="20.2"
                             max="298.6"
                             step="any"
                             value={formData.rainfall}
                             onChange={handleChange}
                             required
                         />
                    </div>

                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Analysing..." : "Generate Recommendations"}
                </button>

            </form>

            {error && <p className="error-message">{error}</p>}

            {recommendations.length > 0 && (
                <div className="recommendation-results">

                    <h3>Top Crop Predictions</h3>
                    {confidence !== null && (
                         <div className="confidence-card">
                             <span>Model Confidence</span>
                             <strong>{confidence}%</strong>
                             <span className="confidence-level">
                                 {confidenceLevel} Confidence
                             </span>
                         </div>
                     )}

                    {recommendations.map((item, index) => (
                        <div className="recommendation-item" key={item.crop}>

                            <div>
                                <strong>#{index + 1} {item.crop}</strong>
                                <span>{item.probability}%</span>
                            </div>

                            <div className="probability-bar">
                                <div
                                    className="probability-fill"
                                    style={{ width: `${item.probability}%` }}
                                ></div>
                            </div>

                        </div>
                    ))}

                    <p className="prediction-note">
                        These are model estimates based on the supplied dataset,
                        not guaranteed agricultural outcomes.
                    </p>

                </div>
            )}

        </section>
    );
}

export default CropRecommendation;