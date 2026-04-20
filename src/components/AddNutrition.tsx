import React, { useState } from 'react';
import type { Nutrition } from '../services/api';
import { Button, TextField, Box, Typography } from '@mui/material';

interface AddNutritionProps {
  onAdd: (nutrition: Omit<Nutrition, 'id'>) => void;
}

const AddNutrition: React.FC<AddNutritionProps> = ({ onAdd }) => {
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (foodName && calories && protein) {
      onAdd({
        foodName,
        calories: parseInt(calories),
        protein: parseFloat(protein),
      });
      setFoodName('');
      setCalories('');
      setProtein('');
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ marginBottom: 4 }}>
      <Typography variant="h5" gutterBottom>
        Add Nutrition Entry
      </Typography>
      <TextField
        label="Food Name"
        value={foodName}
        onChange={(e) => setFoodName(e.target.value)}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Calories"
        type="number"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
        fullWidth
        margin="normal"
        required
      />
      <TextField
        label="Protein (g)"
        type="number"
        value={protein}
        onChange={(e) => setProtein(e.target.value)}
        fullWidth
        margin="normal"
        required
      />
      <Button type="submit" variant="contained" color="primary">
        Add Entry
      </Button>
    </Box>
  );
};

export default AddNutrition;