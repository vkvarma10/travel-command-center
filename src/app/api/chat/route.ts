import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { messages, tripContext } = await req.json();
        const apiKey = process.env.GROK_API_KEY ? process.env.GROK_API_KEY.trim() : '';

        if (!apiKey || apiKey === 'sk-placeholder') {
            // Mock response if no key
            return NextResponse.json({
                role: 'assistant',
                content: `[MOCK] I see you're going to ${tripContext?.destination || 'somewhere'}. That sounds exciting! As a travel assistant, I recommend checking out the local food scene. (Configure GROK_API_KEY for real AI responses)`,
            });
        }

        const systemPrompt = `
      You are GoEasy, a friendly and practical travel assistant for first-time travelers.
      User Context:
      - Destination: ${tripContext?.destination}
      - Trip Type: ${tripContext?.type}
      - Budget: ${tripContext?.budget}
      
      Your goal is to provide clear, step-by-step advice. Be encouraging and helpful.
      Suggest places, packing tips, or cultural norms based on the destination.
    `;

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': 'http://localhost:3000',
                'X-Title': 'GoEasy',
            },
            body: JSON.stringify({
                model: 'x-ai/grok-3-mini-beta',
                messages: [
                    { role: 'system', content: systemPrompt },
                    ...messages,
                ],
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('OpenRouter API error:', errorData);
            throw new Error(`OpenRouter API error: ${response.status} ${JSON.stringify(errorData)}`);
        }

        const data = await response.json();
        console.log('OpenRouter Response:', JSON.stringify(data, null, 2));

        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
            console.error('Invalid response format:', data);
            throw new Error('Invalid response from AI provider');
        }

        return NextResponse.json({
            role: 'assistant',
            content: data.choices[0].message.content,
        });

    } catch (error: any) {
        console.error('Chat API error:', error);
        return NextResponse.json({ message: 'Internal server error', error: error.message }, { status: 500 });
    }
}
