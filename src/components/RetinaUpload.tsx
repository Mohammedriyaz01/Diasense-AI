import { useState } from "react";
import api from "../services/api";

interface RetinaResult {
  retinopathy: string;
  risk_level: string;
  confidence: number;
  summary: string;
}

const RetinaUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [result, setResult] = useState<RetinaResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
      setPreview(
        URL.createObjectURL(selectedFile)
      );
      setResult(null);
    }
  };

  const handleUpload = async (): Promise<void> => {
    if (!file) {
      alert("Please select a retina image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("file", file);

      const response = await api.post(
        "/api/retina/analyze",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      console.log(
        "Retina Result:",
        response.data
      );

      setResult(response.data);

    } catch (error) {

      console.error(error);

      alert(
        "Retina analysis failed"
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <section
      id="retina"
      className="
        py-24
        px-6
        bg-gradient-to-b
        from-white
        to-sky-50
      "
    >
      <div className="max-w-5xl mx-auto">

        {/* Header */}

        <div className="text-center mb-12">

          <span
            className="
              px-4
              py-2
              rounded-full
              bg-blue-100
              text-blue-600
              font-medium
            "
          >
            AI Retina Screening
          </span>

          <h2
            className="
              text-5xl
              font-extrabold
              mt-6
              text-slate-900
            "
          >
            Retina Analysis Center
          </h2>

          <p
            className="
              mt-4
              text-slate-500
              text-lg
            "
          >
            Upload retinal fundus images and
            receive AI-powered diabetic
            retinopathy analysis.
          </p>

        </div>

        {/* Upload Container */}

        <div
          className="
            bg-white
            rounded-[40px]
            shadow-2xl
            border
            border-slate-100
            p-10
          "
        >

          {/* Upload Area */}

          <div
            className="
              border-2
              border-dashed
              border-blue-200
              rounded-3xl
              p-12
              text-center
              bg-slate-50
            "
          >

            <div className="text-7xl mb-4">
              👁️
            </div>

            <h3 className="text-2xl font-bold">
              Upload Retina Scan
            </h3>

            <p className="text-slate-500 mt-2">
              Supported formats:
              JPG, JPEG, PNG
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="
                mt-6
                block
                mx-auto
              "
            />

            {file && (
              <p
                className="
                  mt-4
                  text-green-600
                  font-semibold
                "
              >
                Selected: {file.name}
              </p>
            )}

            {/* Preview */}

            {preview && (
              <div className="mt-8">

                <img
                  src={preview}
                  alt="Preview"
                  className="
                    mx-auto
                    h-64
                    w-auto
                    rounded-3xl
                    shadow-xl
                    object-cover
                  "
                />

              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={loading}
              className="
                mt-8
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-8
                py-4
                rounded-full
                transition-all
                font-semibold
              "
            >
              {loading
                ? "Analyzing..."
                : "Analyze Retina"}
            </button>

          </div>

          {/* Results */}

          {result && (

            <div
              className="
                mt-10
                grid
                md:grid-cols-2
                gap-6
              "
            >

              {/* Diagnosis */}

              <div
                className="
                  bg-white
                  border
                  border-slate-100
                  rounded-3xl
                  shadow-xl
                  p-8
                "
              >
                <h3 className="text-2xl font-bold">
                  Diagnosis
                </h3>

                <p
                  className={`
                    mt-4
                  text-4xl
                 font-black
                 ${result.retinopathy
                      .toLowerCase()
                      .includes("no")
                      ? "text-green-600"
                      : "text-red-600"
                    }
                 `}
                >
                  {result.retinopathy}
                </p>

              </div>

              {/* Confidence */}

              <div
                className="
    bg-white
    border
    border-slate-100
    rounded-3xl
    shadow-xl
    p-8
  "
              >
                <h3 className="text-2xl font-bold">
                  Confidence
                </h3>

                <p
                  className="
                    mt-4
                   text-4xl
                   font-black
                   text-blue-600
    "
                >
                  {
                    result.confidence <= 1
                      ? (result.confidence * 100).toFixed(0)
                      : result.confidence.toFixed(0)
                  }%
                </p>

                <p
                  className="
                    mt-3
                    text-lg
                    font-semibold
                    text-slate-600
    "
                >
                  Risk Level: {result.risk_level}
                </p>

              </div>

              {/* AI Interpretation */}

              <div
                className="
                  md:col-span-2
                  bg-gradient-to-r
                  from-blue-600
                  to-cyan-500
                  text-white
                  rounded-3xl
                  p-8
                  shadow-xl
                "
              >
                <h3 className="text-2xl font-bold">
                  AI Interpretation
                </h3>

                <p className="mt-4 text-blue-100">
                  The retinal image has been
                  processed using deep learning
                  algorithms to identify diabetic
                  retinopathy signs and severity
                  indicators. This result is
                  intended for screening purposes
                  and should be reviewed by a
                  healthcare professional.
                </p>

              </div>

            </div>

          )}

        </div>

      </div>
    </section>
  );
};

export default RetinaUpload;