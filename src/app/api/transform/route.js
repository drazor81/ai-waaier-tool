import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request) {
  try {
    const { assignmentText, targetCategory } = await request.json();

    if (!assignmentText || !targetCategory) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'VUL_HIER_JE_API_SLEUTEL_IN') {
      throw new Error("Geen geldige Gemini API sleutel gevonden in .env.local");
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const categoryText = {
      1: "1. Geen AI: De opdracht moet volledig zonder hulp van AI worden uitgevoerd in een gecontroleerde setting. Geef aan dat AI streng verboden is.",
      2: "2. Plannen met AI: Studenten mogen AI gebruiken om te plannen en informatie te verzamelen. Het eindresultaat maken ze zelf. Laat ze verantwoorden (bv screenshot of beschrijving) hoe ze AI hebben ingezet in de planningsfase.",
      3: "3. Verbeteren met AI: Studenten maken eerst zelf een versie en gebruiken AI om het werk te verbeteren (feedback/nakijken/formuleren). Ze moeten zowel de eerste als definitieve versie inleveren plus een uitleg wat AI heeft aangepast.",
      4: "4. Samenwerken met AI: AI mag voor alle onderdelen gebruikt worden. Studenten moeten aantonen dat ze de AI kritisch gebruiken, de regie behouden en de uitkomst controleren. Vraag om een reflectie of overzicht van het AI-gebruik.",
      5: "5. Innoveren met AI: Studenten experimenteren met AI om nieuwe inzichten te krijgen of oplossingen te bedenken die zonder AI onmogelijk waren. Geef ruimte voor creativiteit en vraag hen om de kansen en risico's van hun gekozen AI tools te benoemen."
    };

    const prompt = `Je bent een expert in het onderwijs. Vorm de onderstaande originele opdracht om naar categorie ${targetCategory} van de AI-waaier.

De regels voor categorie ${targetCategory} zijn:
${categoryText[targetCategory]}

Originele opdracht:
"""
${assignmentText}
"""

Herschrijf de opdracht zodat deze duidelijk is voor de student. Integreer de regels van categorie ${targetCategory} op een natuurlijke manier in de opdracht. Voeg eventueel een kopje "Regels omtrent AI-gebruik" of "Inleververeisten" toe indien dit de opdracht duidelijker maakt.
Retourneer je antwoord opgemaakt in Markdown, met heldere kopjes en lijsten. Ga niet praten over wat je hebt gedaan, maar geef puur de nieuwe opdracht tekst.`;

    const result = await model.generateContent(prompt);
    const transformedAssignment = result.response.text();

    return NextResponse.json({
      transformedAssignment
    });
  } catch (error) {
    console.error('Error transforming assignment:', error);
    return NextResponse.json({ error: error.message || 'Failed to transform assignment' }, { status: 500 });
  }
}
