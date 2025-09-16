import * as React from 'react';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import RNBootSplash from "react-native-bootsplash";
import { PersistGate } from 'redux-persist/integration/react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


import { persistor, store } from './src/store';
import RouterNavigation from './src/navigation/route-navigation';
import ToasterWrapper from './src/components/toast-wrapper/toast-wrapper';

import './src/localization/i18n';


// Deep linking
const linking = {
  prefixes: ['myapp://', 'https://myapp.com'],
  config: {
    screens: {
      Home: 'home',
      Profile: 'profile/:id',
    },
  },
};


export default function App() {


  useEffect(() => {
    // Hide splash after loading
    const init = async () => {
      await new Promise(resolve => setTimeout(resolve, 1500)); // simulate loading
    };
    init().finally(() => {
      RNBootSplash.hide({ fade: true });
    });
  }, []);


  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <NavigationContainer linking={linking}>
              <ToasterWrapper>
                <RouterNavigation />
              </ToasterWrapper>
            </NavigationContainer>
          </SafeAreaView>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
