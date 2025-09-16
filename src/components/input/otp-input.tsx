import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
  StyleProp,
  Dimensions,
} from 'react-native';

export interface OtpCodeProps {
  size: number;
  code: string;
  autoFocus?: boolean;
  secureTextEntry?: boolean;
  onOtpChange: (value: string) => void;
  containerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}

export interface OtpInputRef {
  reset: () => void;
  setOtp: (value: string) => void;
}

const { width } = Dimensions.get('window');

export const OtpInput = React.forwardRef<OtpInputRef, OtpCodeProps>(
  (
    {
      size,
      code,
      autoFocus,
      secureTextEntry,
      onOtpChange,
      style,
      containerStyle,
    },
    ref
  ) => {
    const [otp, setOtp] = useState(Array(size).fill(''));
    const inputs = useRef<(TextInput | null)[]>(new Array(size).fill(null));

    useImperativeHandle(ref, () => ({
      reset: () => {
        setOtp(Array(size).fill(''));
        inputs.current?.[0]?.focus();
      },
      setOtp: (value: string = '') => {
        setOtp(value.slice(0, size).split(''));
      },
    }));

    useEffect(() => {
      inputs.current = inputs.current.slice(0, size);
    }, [size]);

    useEffect(() => {
      if (code && code.length === size) {
        const newOtp = code.split('');
        setOtp(newOtp);

        setTimeout(() => {
          inputs.current?.[size - 1]?.focus();
        }, 100);
      } else if (code === '') {
        setOtp(Array(size).fill(''));
        inputs.current?.[0]?.focus();
      }
    }, [code, size]);

    const handlePinChange = (text: string, index: number) => {
      const newOtp = [...otp];
      newOtp[index] = text;

      if (newOtp.join('').length === size) {
        Keyboard.dismiss();
      }

      setOtp(newOtp);
      onOtpChange(newOtp.join(''));

      if (text && index < size - 1) {
        inputs.current[index + 1]?.focus();
      } else if (!text) {
        inputs.current?.[index - 1]?.focus();
      }
    };

    const handleBackspace = (index: number) => {
      if (index > 0) {
        inputs.current?.[index - 1]?.focus();
      }
    };

    return (
      <View
        style={[
          styles.container,
          { justifyContent: size === 6 ? 'space-between' : 'center' },
          containerStyle,
        ]}
      >
        {Array(size)
          .fill('')
          .map((_, i) => (
            <TextInput
              key={`otp_pin_${i}`}
              maxLength={1}
              value={otp[i] || ''}
              keyboardType="numeric"
              ref={(ref) => {
                inputs.current[i] = ref;
              }}
              style={[styles.input(size), style]}
              secureTextEntry={secureTextEntry}
              autoFocus={i === 0 && otp.every((ele) => ele === '') && autoFocus}
              onChangeText={(text) => handlePinChange(text, i)}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === 'Backspace') {
                  handleBackspace(i);
                }
              }}
            />
          ))}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 20,
    alignItems: 'center',
  },
  input: (size: number) =>
    ({
      height: 50,
      width: (width - 60) / size, // dynamically size based on screen width
      borderColor: '#007AFF',
      color: '#000',
      backgroundColor: '#fff',
      borderWidth: 1,
      marginHorizontal: 5,
      borderRadius: 8,
      textAlign: 'center',
      fontSize: 18,
    } as const),
});
export default OtpInput;