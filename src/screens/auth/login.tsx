import * as React from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import CustomButton from '../../components/common/custom-button';
import { useTranslation } from 'react-i18next';
import CustomDatePicker from '../../components/common/custom-date-picker';
import CustomCalendar from '../../components/common/custom-calender';

const LaunchScreen = () => {

    const { t } = useTranslation();
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Welcome to the Launch Screen!</Text>
            <CustomButton title={t('screens.dashboard.description')} onPress={() => Alert.alert('Button Pressed!')} />
            <CustomDatePicker />
            <CustomCalendar />
        </View>
    );
}   

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    text: { 
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
});
export default LaunchScreen;