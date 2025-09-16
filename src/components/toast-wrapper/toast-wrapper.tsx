import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-elements';
import Toast from 'react-native-toast-notifications';
import { ToastProps } from 'react-native-toast-notifications/lib/typescript/toast';

declare global {
  var toast: {
    show: (message: string, options?: any) => void;
    hide: () => void;
    isActive?: boolean;
  } | any | null;
}

// Custom Toaster Component
const CustomToaster = (props: any) => {
  const data = props?.message?.data;
  const bgColor = data?.type === 'success' ? 'pink' : 'green';
  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.childContainer}>
        <Text style={styles.messageText}>{data?.message}</Text>
        <TouchableOpacity onPress={() => props.onHide()}>
          <Icon name="closecircle" type="antdesign" size={18} color={'#fff'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Wrapper Component for Toasts
const ToasterWrapper = ({ children }: any) => {

  const toastRef = useRef<ToastProps | any | null>(null);

  useEffect(() => {
    console.log('Initializing global.toast');
    global.toast = {
      show: (message: string, options: any = {}) => {
        console.log('Showing toast:', message);
        if (!global.toast?.isActive) {
          toastRef.current?.show({
            type: options.type || 'success',
            data: { message, type: options.type || 'success' },
          }, message);
          global.toast.isActive = true;
          setTimeout(() => { global.toast.isActive = false; }, 3000);
        }
      },
      hide: () => {
        console.log('Hiding toast');
        toastRef.current?.hideAll();
        global.toast.isActive = false;
      },
    };
  
    return () => {
      console.log('Cleaning up global.toast');
      global.toast = null;
    };
  }, []);

  return (
    <>
      <Toast
        ref={(ref) => (toastRef.current = ref)}
        placement="top"
        duration={3000}
        offset={50}
        offsetTop={40}
        swipeEnabled={true}
        renderToast={CustomToaster}
      />
      {children}
    </>
  );
};

export default ToasterWrapper;

// Styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fffccc',
    borderRadius: 10,
    width: '80%',
    flex: 1,
    marginVertical: 5,
  },
  childContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    gap: 10,
  },
  messageText: {
    flex: 1,
    color: '#fff',
    fontSize: 13,
  },
});
