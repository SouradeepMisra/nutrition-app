import React from 'react';
import type { Nutrition } from '../services/api';
import { Button, Card, CardContent, Typography } from '@mui/material';

interface NutritionItemProps {
  item: Nutrition;
  onDelete: (id: number) => void;
}

const NutritionItem: React.FC<NutritionItemProps> = ({ item, onDelete }) => {
  return (
    <Card sx={{ marginBottom: 2 }}>
      <CardContent>
        <Typography variant="h6">{item.foodName}</Typography>
        <Typography>Calories: {item.calories}</Typography>
        <Typography>Protein: {item.protein}g</Typography>
        <Button variant="contained" color="error" onClick={() => onDelete(item.id!)}>
          Delete
        </Button>
      </CardContent>
    </Card>
  );
};

export default NutritionItem;