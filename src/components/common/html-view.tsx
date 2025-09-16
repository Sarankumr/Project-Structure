import React from 'react';
import { StyleSheet } from 'react-native';
import RenderHtml from 'react-native-render-html';

interface HTMLViewProps {
  description: string;
}

export const HTMLView: React.FC<HTMLViewProps> = ({ description }) => {
  if (!description) return null;

  return (
    <RenderHtml
      contentWidth={400} // Replace with your container width or make it dynamic
      source={{ html: description }}
      tagsStyles={styles}
    />
  );
};

const styles = StyleSheet.create({
  a: {
    fontWeight: '300',
    fontFamily: 'System', // Replace with your default font
    color: '#000000',
    fontSize: 16,
  },
  ul: {
    fontFamily: 'System',
    color: '#000000',
    fontSize: 16,
  },
  li: {
    fontFamily: 'System',
    color: '#000000',
    fontSize: 16,
  },
  p: {
    fontFamily: 'System',
    color: '#000000',
    fontSize: 16,
  },
  strong: {
    fontFamily: 'System',
    color: '#000000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  span: {
    fontFamily: 'System',
    color: '#000000',
    fontSize: 16,
  },
});
