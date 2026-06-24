import { useState } from "react";
import api from "../services/api";

const RetinaAnalysis = () => {

  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);

  const analyze = async () => {

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
      "/api/retina/analyze",
      formData
    );

    setResult(response.data);
  };

  return (
    <div>

      <input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setFile(e.target.files?.[0] || null)
        }
      />

      <button onClick={analyze}>
        Analyze Retina
      </button>

      {result && (
        <div>
          <h3>{result.retinopathy}</h3>
          <p>{result.risk_level}</p>
          <p>{result.confidence}%</p>
          <p>{result.summary}</p>
        </div>
      )}

    </div>
  );
};

export default RetinaAnalysis;