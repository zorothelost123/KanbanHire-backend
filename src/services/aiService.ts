import { GoogleGenerativeAI } from '@google/generative-ai';

export const parseJobDescription = async (jobDescription: string) => {
  const apiKey = process.env.GEMINI_API_KEY as string;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not defined in environment variables');
  }

  const genAI = new GoogleGenerativeAI(apiKey);

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `Analyze the following job description and extract the relevant information. 
    Return ONLY a highly structured JSON object with the exact following schema:
    {
      "company": "Company Name",
      "role": "Role Name",
      "extractedSkillsRequired": ["skill1", "skill2"],
      "extractedSkillsNiceToHave": ["skill3", "skill4"],
      "seniority": "e.g., Junior, Mid, Senior",
      "location": "Location info",
      "resumeSuggestions": ["Generate 3 to 5 tailored resume bullet points highlighting skills relevant to this specific role. Make them highly actionable and ATS optimized."]
    }
    
    Job Description:
    ${jobDescription}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    // Clean JSON markdown blocks if present
    if (text.startsWith('\`\`\`json')) {
      text = text.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
    } else if (text.startsWith('\`\`\`')) {
      text = text.replace(/\`\`\`/g, '').trim();
    }

    return JSON.parse(text);
  } catch (error: any) {
    if (error.status === 429) {
      console.error('AI service limit has reached, try again later');
      throw new Error('AI service limit has reached, try again later');
    }
    console.error('Error parsing JD with Gemini:', error);
    throw new Error('Failed to parse job description.');
  }
};
