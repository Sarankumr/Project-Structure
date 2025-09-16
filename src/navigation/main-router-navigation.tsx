import * as React from 'react'; 
import { createStackNavigator } from '@react-navigation/stack'; 

import { Paths } from './paths'; 
import { RootStackParamList } from './types';
import DashboardScreen from '../screens/dashboard/dashboard';




export const MainRouterNavigation = () => { 
    const Stack = createStackNavigator<RootStackParamList>(); 
    console.log('@@@@@@ main router navigation ========>>>>>>>>>>>>>')
    return ( 
        <Stack.Navigator 
            initialRouteName={Paths.Pin} 
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name={Paths.Pin} component={DashboardScreen} />
            
        </Stack.Navigator> 
    ); 
}; 
