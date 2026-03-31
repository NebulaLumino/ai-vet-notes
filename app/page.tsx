"use client";

import { useState } from "react";

const ACCENT = "hsl(120, 70%, 45%)";

export default function VetNotesPage() {
  const [patientSignalment, setPatientSignalment] = useState("");
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [history, setHistory] = useState("");
  const [physicalExam, setPhysicalExam] = useState("");
  const [diagnosticFindings, setDiagnosticFindings] = useState("");
  const [assessment, setAssessment] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ patientSignalment, chiefComplaint, history, physicalExam, diagnosticFindings, assessment }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Veterinary Note Writer
          </h1>
          <p className="text-gray-400">
            Enter clinical observations and generate professional SOAP notes and diagnosis summaries.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Clinical Information
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Patient Signalment</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition resize-none"
                rows={2}
                placeholder="e.g., 5-year-old male neutered Labrador Retriever, 32 kg..."
                value={patientSignalment}
                onChange={(e) => setPatientSignalment(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Chief Complaint</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition resize-none"
                rows={2}
                placeholder="e.g., Limping left forelimb for 3 days, not weight-bearing..."
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">History</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition resize-none"
                rows={3}
                placeholder="e.g., Acute onset after playing fetch, no known trauma, up-to-date on vaccinations..."
                value={history}
                onChange={(e) => setHistory(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Physical Examination Findings</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition resize-none"
                rows={3}
                placeholder="e.g., BCS 6/9, T=38.5C, HR=90, Grade 2/5 left shoulder pain, no swelling..."
                value={physicalExam}
                onChange={(e) => setPhysicalExam(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Diagnostic Findings</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition resize-none"
                rows={3}
                placeholder="e.g., Radiographs: mild osteophyte formation humeral head, joint fluid: WNL..."
                value={diagnosticFindings}
                onChange={(e) => setDiagnosticFindings(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Assessment / Diagnosis</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-green-500 transition resize-none"
                rows={3}
                placeholder="e.g., Osteoarthritis left shoulder, rule out CCL injury, rule out fracture..."
                value={assessment}
                onChange={(e) => setAssessment(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Generating SOAP Notes..." : "Generate SOAP Notes"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Generated Veterinary Notes
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
