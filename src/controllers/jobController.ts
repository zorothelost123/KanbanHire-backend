import { Request, Response } from 'express';
import { fetchLiveJobs } from '../services/jsearchService';

export const getJobDiscoveryFeed = async (req: Request, res: Response) => {
  try {
    const { query, page } = req.query;
    const searchQuery = query ? String(query) : 'developer entry level';
    const pageNum = page ? Number(page) : 1;

    const data = await fetchLiveJobs(searchQuery, pageNum);
    return res.status(200).json(data);
  } catch (error: any) {
    return res.status(500).json({ message: 'Server error parsing JD', error: error.message });
  }
};
