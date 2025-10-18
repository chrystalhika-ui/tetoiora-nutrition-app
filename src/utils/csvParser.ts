import { Food, Supplement } from '../types/nutrition';

export const parseFoodData = (csvData: string): Food[] => {
  const lines = csvData.trim().split('\n');
  const foods: Food[] = [];
  
  // Skip header row
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const values = parseCSVLine(line);
    
    if (values.length >= 7) {
      foods.push({
        category: values[0],
        foodChoice: values[1],
        servingSize: values[2],
        gramsOrMls: values[3],
        carbs: parseFloat(values[4]) || 0,
        protein: parseFloat(values[5]) || 0,
        fat: parseFloat(values[6]) || 0,
      });
    }
  }
  
  return foods;
};

export const parseSupplementData = (csvData: string): Supplement[] => {
  const lines = csvData.trim().split('\n');
  const supplements: Supplement[] = [];
  
  // Skip header row
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    const values = parseCSVLine(line);
    
    if (values.length >= 2) {
      supplements.push({
        supplementTime: values[0],
        supplementName: values[1],
      });
    }
  }
  
  return supplements;
};

const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  
  result.push(current.trim());
  return result;
};