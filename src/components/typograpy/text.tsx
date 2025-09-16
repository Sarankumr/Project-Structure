import React, { FunctionComponent } from "react";
import { Text as RNText, GestureResponderEvent, TextStyle, PixelRatio } from "react-native";

export type MantineSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | (string & {});
export type MantineFontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';

export type Props = {
  mt?: number;
  mb?: number;
  ml?: number;
  mr?: number;
  pt?: number;
  pb?: number;
  pl?: number;
  pr?: number;
  fontSize?: number;
  color?: string;
  background?: string;
  style?: TextStyle;
  numberOfLines?: number;
  align?: TextStyle["textAlign"];
  isUpperCase?: boolean;
  fontFamily?: string;
  onPress?: (event: GestureResponderEvent) => void;
  fontWeight?: MantineFontWeight;
  lineHeight?: number | string;
  id?: string;
  underline?: boolean;
  children: React.ReactNode;
  size?: MantineSize;
  fw?: MantineFontWeight;
};


const getFontSize = (originalSize: number) => {
  if(PixelRatio.get() < 1.5) {
      return (originalSize * 0.5 ) / PixelRatio.get() 
  }else if(PixelRatio.get() >= 1.5 && PixelRatio.get() < 2.5) {
      return (originalSize * 1.5 ) / PixelRatio.get() 
  }else if(PixelRatio.get() >= 2.5){
      return (originalSize * 2.5 ) / PixelRatio.get() 
  }else{
      return originalSize
  }
}

const sizeMapping: Record<MantineSize, number> = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24
};

const Text: FunctionComponent<Props> = ({
  mt = 0,
  mb = 0,
  ml = 0,
  mr = 0,
  pt = 0,
  pb = 0,
  pl = 0,
  pr = 0,
  fontSize,
  color = "#fff",
  background = "transparent",
  numberOfLines,
  align = "left",
  isUpperCase = false,
  fontFamily = "System",
  underline = false,
  onPress,
  fontWeight = '600',
  lineHeight,
  children,
  size = "sm",
  style = {},
  fw,
  ...props
}) => {



  const computedFontSize = fontSize ?? (size && sizeMapping[size]) ?? 14;
  const computedLineHeight = lineHeight ? typeof lineHeight === "string"
      ? parseFloat(lineHeight) : lineHeight : undefined;

  const resolvedFontWeight: TextStyle["fontWeight"] = fw || fontWeight || "normal";

  const textStyles: TextStyle = {
    color,
    fontFamily,
    fontWeight: resolvedFontWeight,
    fontSize: computedFontSize,
    lineHeight: computedLineHeight,
    backgroundColor: background,
    textAlign: align as TextStyle["textAlign"],
    textDecorationLine: underline ? "underline" : "none",
  };

  const marginPaddingStyles: TextStyle = {
    marginTop: mt,
    marginBottom: mb,
    marginLeft: ml,
    marginRight: mr,
    paddingTop: pt,
    paddingBottom: pb,
    paddingLeft: pl,
    paddingRight: pr,
  };

  const content = isUpperCase && typeof children === "string" ? children.toUpperCase() : children;

  return (
    <RNText
      {...props}
      onPress={onPress}
      allowFontScaling={false}
      numberOfLines={numberOfLines}
      style={[textStyles, marginPaddingStyles, style]}
    >
      {content}
    </RNText>
  );
};

export default Text;
