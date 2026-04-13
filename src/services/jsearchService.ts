import axios from 'axios';

const JSEARCH_API_URL = 'https://jsearch.p.rapidapi.com/search';
const JSEARCH_API_HOST = 'jsearch.p.rapidapi.com';

export const fetchLiveJobs = async (query: string, page: number = 1) => {
  const apiKey = process.env.X_RAPIDAPI_KEY as string;
  
  if (!apiKey) {
    throw new Error('X_RAPIDAPI_KEY is missing from environment variables');
  }

  try {
    const response = await axios.get(JSEARCH_API_URL, {
      params: { query, page, num_pages: 1, country: 'in' },
      headers: {
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': JSEARCH_API_HOST
      }
    });

    return response.data;
  } catch (error: any) {
    const status = error.response?.status;
    const apiMessage = error.response?.data?.message || error.response?.data?.error;
    console.error('Error fetching jobs from JSearch:', status || error.message);

    if (status === 403) {
      throw new Error('JSearch rejected the RapidAPI key or plan. Check that the key is active and subscribed to the JSearch API.');
    }

    throw new Error(apiMessage || 'Failed to fetch live job feed');
  }
};
