// src/components/CustomDatePicker.tsx
import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import DatePicker from 'react-native-date-picker';

const CustomDatePicker: React.FC = () => {
  const [date, setDate] = useState(new Date());
  const [open, setOpen] = useState(false);

  return (
    <View>
      <Button title="Pick Date" onPress={() => setOpen(true)} />
      <Text style={{ marginTop: 8 }}>Selected: {date.toDateString()}</Text>
      <DatePicker
        modal
        open={open}
        date={date}
        onConfirm={(d) => {
          setOpen(false);
          setDate(d);
        }}
        onCancel={() => setOpen(false)}
      />
    </View>
  );
};

export default CustomDatePicker;
