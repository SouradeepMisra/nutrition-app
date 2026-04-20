import axios from 'axios';

export interface Nutrition {
  id?: number;
  foodName: string;
  calories: number;
  protein: number;
}

const API_BASE_URL = 'http://localhost:3001/nutrition';

export const fetchNutrition = async (): Promise<Nutrition[]> => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const addNutrition = async (nutrition: Omit<Nutrition, 'id'>): Promise<Nutrition> => {
  const response = await axios.post(API_BASE_URL, nutrition);
  return response.data;
};

export const deleteNutrition = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};