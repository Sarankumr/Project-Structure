// src/components/CustomCalendar.tsx
import React from 'react';
import { Calendar } from 'react-native-calendars';

const CustomCalendar: React.FC = () => (
  <Calendar
    onDayPress={(day) => console.log('Selected day', day)}
    markedDates={{
      '2025-09-16': { selected: true, marked: true, selectedColor: 'blue' },
    }}
  />
);

export default CustomCalendar;
