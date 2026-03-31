import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { patientSignalment, chiefComplaint, history, physicalExam, diagnosticFindings, assessment } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are a board-certified veterinary medical writer. Generate a professional veterinary SOAP note and diagnosis summary from the provided clinical information.

Format your response with these sections:

1. **SOAP Note** — properly formatted Subjective, Objective, Assessment, Plan
   - Subjective: Re-state the chief complaint and history in professional clinical language
   - Objective: Present the physical exam and diagnostic findings in clinical shorthand
   - Assessment: List differential diagnoses ranked by likelihood, with final diagnosis
   - Plan: Treatment recommendations, medications, follow-up schedule, and client instructions

2. **Diagnosis Summary** — a 2-3 sentence clinical narrative suitable for the medical record

3. **Client Communication Summary** — plain-language summary the veterinarian can use to explain findings and plan to the pet owner

4. **Medical Abbreviations Used** — list any abbreviations in the input that you expanded for clarity

Write in proper veterinary medical terminology. Use accepted abbreviations where appropriate. The tone should be professional, concise, and clinically accurate.`;

    const userPrompt = `Patient Signalment: ${patientSignalment}
Chief Complaint: ${chiefComplaint}
History: ${history}
Physical Examination: ${physicalExam}
Diagnostic Findings: ${diagnosticFindings}
Assessment / Diagnosis: ${assessment}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.4,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
