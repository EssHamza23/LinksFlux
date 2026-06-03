const Anthropic = require('@anthropic-ai/sdk');

exports.handler = async (event) => {
    const { prompt } = JSON.parse(event.body);
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    const msg = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: 'Write a short 2-3 sentence bio. Return only the bio text.',
        messages: [{ role: 'user', content: prompt }]
    });
    return {
        statusCode: 200,
        body: JSON.stringify({ bio: msg.content[0].text })
    };
};