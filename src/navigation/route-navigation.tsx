import * as React from 'react';
import { useSelector } from 'react-redux';
import { View } from 'react-native';
import { MainRouterNavigation } from './main-router-navigation';
import { RootState } from '../store';
import AuthRouterNavigation from './auth-router-navigation';

const RouterNavigation = () => {

    const accessToken = useSelector((state: RootState) => state.auth.accessToken);
    console.log("@@@@ Access Token ======>>>>>>>>>>>", accessToken); 
    
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);

    React.useEffect(() => {
        if(!!accessToken) setIsLoggedIn(true);
    }, [accessToken])

    return (
        <View style={{ flex: 1 }}>
            <AuthRouterNavigation />
            {/* { isLoggedIn ? <MainRouterNavigation /> : <AuthRouterNavigation /> } */}
        </View>
    );
}

export default RouterNavigation;
