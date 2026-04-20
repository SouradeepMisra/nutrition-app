import React, { useMemo } from 'react';
import type { Nutrition } from '../services/api';
import NutritionItem from './NutritionItem';
import { Typography, Box } from '@mui/material';

interface NutritionListProps {
  nutritionList: Nutrition[];
  onDelete: (id: number) => void;
}

const NutritionList: React.FC<NutritionListProps> = ({ nutritionList, onDelete }) => {
  const totalCalories = useMemo(() => {
    return nutritionList.reduce((sum, item) => sum + item.calories, 0);
  }, [nutritionList]);

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Nutrition Records
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Total Calories: {totalCalories}
      </Typography>
      {nutritionList.map((item) => (
        <NutritionItem key={item.id} item={item} onDelete={onDelete} />
      ))}
    </Box>
  );
};

export default NutritionList;