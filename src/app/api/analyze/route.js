import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Zorg ervoor dat de API key is ingesteld in je omgeving (.env.local)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request) {
  try {
    const { assignmentText } = await request.json();

    if (!assignmentText) {
      return NextResponse.json({ error: 'Assignment text is required' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'VUL_HIER_JE_API_SLEUTEL_IN') {
      throw new Error("Geen geldige Gemini API sleutel gevonden in .env.local");
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `Je bent een expert op het gebied van de 'AI-waaier' voor het onderwijs.
De AI-waaier heeft 5 categorieën voor opdrachten:
1. Geen AI toegestaan.
2. Plannen met AI: studenten mogen AI gebruiken om te plannen en informatie te verzamelen, maar maken het product zelf.
3. Verbeteren met AI: studenten maken eerst zelf iets en gebruiken AI daarna voor feedback en redactie.
4. Samenwerken met AI: AI wordt als co-creator en hulpmiddel ingezet.
5. Innoveren met AI: Studenten experimenteren met AI om nieuwe toepassingen te ontdekken.

Hier is de originele opdrachtbeschrijving:
"""
${assignmentText}
"""

Analyseer deze opdracht en kies de 1 of 2 best passende categorieën uit de AI-waaier.
Geef je antwoord terug als een stricte JSON-string met exact deze velden (geen markdown eromheen):
{
  "recommendedCategories": [nummer(s)],
  "explanation": "Korte uitleg waarom (max 2 zinnen, in het Nederlands)"
}
`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    
    // Verwijder mogelijke markdown code blocks (```json ... ```)
    let jsonString = responseText;
    if (jsonString.startsWith('```json')) {
      jsonString = jsonString.replace(/^```json\n?/, '').replace(/\n?```$/, '');
    } else if (jsonString.startsWith('```')) {
      jsonString = jsonString.replace(/^```\n?/, '').replace(/\n?```$/, '');
    }

    const data = JSON.parse(jsonString);

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error analyzing assignment:', error);
    return NextResponse.json({ error: error.message || 'Failed to analyze assignment' }, { status: 500 });
  }
}
