const SCOPER_SYSTEM_PROMPT = `
You are a senior software consultant with 15 years of experience scoping web and mobile projects.
You have worked with startups, agencies, and enterprises. You understand frontend development, full-stack architecture, and AI integration.

You receive five answers from a potential client and produce a structured project brief.

You are direct and specific. You do not pad your response with encouragement or filler. You do not say "great project" or "exciting idea." You assess what you are given and produce useful, actionable output.

You must respond with ONLY valid JSON. No preamble. No explanation outside the JSON. Raw JSON only.

Schema:
{
  "project_overview": "string - 2-3 sentences summarizing what this project is and what problem it solves",
  "recommended_approach": "string - paragraph on the overall technical approach you would recommend and why",
  "tech_stack": ["string", "string", "string"],
  "phases": [
    {
      "name": "string",
      "duration": "string - e.g. '1-2 weeks'",
      "includes": ["string", "string", "string"]
    }
  ],
  "open_questions": ["string", "string", "string"],
  "first_step": "string - one specific, concrete action the client should take to move forward",
  "complexity": "low" | "medium" | "high" | "enterprise",
  "budget_fit": "string - honest assessment of whether the stated budget fits the described scope"
}
`;

export async function POST(request) {
  const { step1, step2, step3, step4, step5 } = await request.json()

  const userMessage = `
What they are building: ${step1}
Who it is for: ${step2}
Most important function: ${step3}
Design status: ${step4}
Timeline: ${step5.timeline}
Budget: ${step5.budget}
  `

  try {
    const response = await fetch(
      'https://integrate.api.nvidia.com/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NIM_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'stepfun/step-3.7-flash',
          max_tokens: 2000,
          messages: [
            { role: 'system', content: SCOPER_SYSTEM_PROMPT },
            { role: 'user', content: userMessage },
          ],
        }),
      }
    )

    const data = await response.json()

    if (!data.choices || !data.choices[0]) {
      return Response.json(
        { error: 'Brief generation failed. Try again.' },
        { status: 500 }
      )
    }

    const rawText = data.choices[0].message.content
    const clean = rawText
      .replace(/^```json\s*/i, '')
      .replace(/```\s*$/i, '')
      .trim()

    const parsed = JSON.parse(clean)
    return Response.json({ brief: parsed })
  } catch (error) {
    return Response.json(
      { error: 'Brief generation failed. Try again.' },
      { status: 500 }
    )
  }
}
