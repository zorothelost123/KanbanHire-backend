import { Request, Response } from 'express';
import { parseJobDescription } from '../services/aiService';

export const parseController = async (req: Request, res: Response) => {
  try {
    const { jobDescription } = req.body;
    
    if (!jobDescription) {
      return res.status(400).json({ message: 'Job description is required.' });
    }

    const aiResult = await parseJobDescription(jobDescription);
    
    // NOTE: Stripe/Freemium gate logic will be integrated around this step 
    // to determine if the user gets the basic 3 bullet points vs full ATS optimization.

    return res.status(200).json(aiResult);
  } catch (error: any) {
    if (error.message === 'AI service limit has reached, try again later') {
      return res.status(429).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Server error parsing JD', error: error.message });
  }
};
