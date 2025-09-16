// src/components/CustomDropdown.tsx
import React from 'react';
import { StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

type Props = {
  data: { label: string; value: string }[];
  value: string;
  onChange: (val: string) => void;
};

const CustomDropdown: React.FC<Props> = ({ data, value, onChange }) => (
  <Dropdown
    style={styles.dropdown}
    data={data}
    labelField="label"
    valueField="value"
    value={value}
    onChange={(item) => onChange(item.value)}
    placeholder="Select item"
  />
);

const styles = StyleSheet.create({
  dropdown: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    marginVertical: 6,
  },
});

export default CustomDropdown;
