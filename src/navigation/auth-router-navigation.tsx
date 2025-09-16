import * as React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import { Paths } from './paths';
import { RootStackParamList } from './types';
import LaunchScreen from '../screens/auth/login';


const AuthRouterNavigation = () => {

    const Stack = createStackNavigator<RootStackParamList>();
    
    return (
        <Stack.Navigator
            initialRouteName={Paths.Login}
            screenOptions={{ headerShown: false }}
        >
            <Stack.Screen name={Paths.Login} component={LaunchScreen} />
        </Stack.Navigator>
    )
}


export default AuthRouterNavigation;