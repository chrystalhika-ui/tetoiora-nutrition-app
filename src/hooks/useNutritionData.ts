import { useState, useEffect } from 'react';
import { Food, Supplement } from '../types/nutrition';
import { parseFoodData, parseSupplementData } from '../utils/csvParser';

export const useNutritionData = () => {
  const [foods, setFoods] = useState<Food[]>([]);
  const [supplements, setSupplements] = useState<Supplement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      let retries = 3;
      let lastError: Error | null = null;

      while (retries > 0) {
        try {
          // Load food data with cache busting
          const timestamp = Date.now();
          const foodResponse = await fetch(`/data/Food_List_All_Categories_With_Macros.csv?t=${timestamp}`, {
            cache: 'no-cache',
            headers: {
              'Cache-Control': 'no-cache',
            },
          });

          if (!foodResponse.ok) {
            throw new Error(`Failed to load food data: ${foodResponse.status}`);
          }

          const foodCsv = await foodResponse.text();
          const parsedFoods = parseFoodData(foodCsv);

          // Load supplement data with cache busting
          const supplementResponse = await fetch(`/data/Supplement_Intake_Template.csv?t=${timestamp}`, {
            cache: 'no-cache',
            headers: {
              'Cache-Control': 'no-cache',
            },
          });

          if (!supplementResponse.ok) {
            throw new Error(`Failed to load supplement data: ${supplementResponse.status}`);
          }

          const supplementCsv = await supplementResponse.text();
          const parsedSupplements = parseSupplementData(supplementCsv);

          setFoods(parsedFoods);
          setSupplements(parsedSupplements);
          setError(null);
          break;
        } catch (err) {
          lastError = err as Error;
          console.error(`Error loading nutrition data (${retries} retries left):`, err);
          retries--;

          if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
      }

      if (retries === 0 && lastError) {
        setError(lastError.message);
        console.error('Failed to load nutrition data after all retries');
      }

      setLoading(false);
    };

    loadData();
  }, []);

  return { foods, supplements, loading, error };
};