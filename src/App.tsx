import React, { useState, useEffect } from 'react';
import type { Nutrition } from './services/api';
import { fetchNutrition, addNutrition, deleteNutrition } from './services/api';
import NutritionList from './components/NutritionList';
import AddNutrition from './components/AddNutrition';
import { Container, Typography, Box } from '@mui/material';

const App: React.FC = () => {
  const [nutritionList, setNutritionList] = useState<Nutrition[]>([]);

  useEffect(() => {
    const loadNutrition = async () => {
      try {
        const data = await fetchNutrition();
        setNutritionList(data);
      } catch (error) {
        console.error('Error fetching nutrition data:', error);
      }
    };
    loadNutrition();
  }, []);

  const handleAdd = async (newItem: Omit<Nutrition, 'id'>) => {
    try {
      const addedItem = await addNutrition(newItem);
      setNutritionList([...nutritionList, addedItem]);
    } catch (error) {
      console.error('Error adding nutrition:', error);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteNutrition(id);
      setNutritionList(nutritionList.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting nutrition:', error);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Nutrition Tracker
        </Typography>
        <AddNutrition onAdd={handleAdd} />
        <NutritionList nutritionList={nutritionList} onDelete={handleDelete} />
      </Box>
    </Container>
  );
};

export default App;
