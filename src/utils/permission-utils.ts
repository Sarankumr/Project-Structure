import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { Platform } from 'react-native';

// Define a list of permissions based on platform
const PERMISSION_LIST: any = {
    camera: Platform.select({
        ios: PERMISSIONS.IOS.CAMERA,
        android: PERMISSIONS.ANDROID.CAMERA,
    }),
    location: Platform.select({
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
        android: PERMISSIONS.ANDROID.ACCESS_BACKGROUND_LOCATION,
    }),
    microphone: Platform.select({
        ios: PERMISSIONS.IOS.MICROPHONE,
        android: PERMISSIONS.ANDROID.RECORD_AUDIO,
    }),
    storage: Platform.select({
        ios: PERMISSIONS.IOS.PHOTO_LIBRARY,
        android: PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
    }),
    contacts: Platform.select({
        ios: PERMISSIONS.IOS.CONTACTS,
        android: PERMISSIONS.ANDROID.READ_CONTACTS,
    }),
    bluetooth: Platform.select({
        ios: PERMISSIONS.IOS.BLUETOOTH,
        android: PERMISSIONS.ANDROID.BLUETOOTH_SCAN,
    }),
    notifications: Platform.select({
        ios: PERMISSIONS.IOS.LOCATION_ALWAYS,
        android: PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
    }),
};


// Function to check permission status
export const checkPermission = async (type: any) => {
    const permission = PERMISSION_LIST[type];
    if (!permission) {
        console.warn(`Permission type '${type}' is not defined`);
        return RESULTS.UNAVAILABLE;
    }
    try {
        const result = await check(permission);
        console.log(`${type} permission status:`, result);
        return result;
    } catch (error) {
        console.error(`Error checking ${type} permission:`, error);
        return RESULTS.UNAVAILABLE;
    }
};



// Function to request permission
export const requestPermission = async (type: any) => {
    const permission = PERMISSION_LIST[type];
    if (!permission) {
        console.warn(`Permission type '${type}' is not defined`);
        return RESULTS.UNAVAILABLE;
    }
    try {
        const result = await request(permission);
        console.log(`${type} permission request result:`, result);
        return result;
    } catch (error) {
        console.error(`Error requesting ${type} permission:`, error);
        return RESULTS.UNAVAILABLE;
    }
};

// Function to check and request permission if not granted
export const ensurePermission = async (type: any) => {
    const status = await checkPermission(type);
    if (status === RESULTS.GRANTED) {
        console.log(`${type} permission already granted.`);
        return RESULTS.GRANTED;
    } else {
        return await requestPermission(type);
    }
};

// Export all permission keys for easier access
export const PERMISSION_TYPES = Object.keys(PERMISSION_LIST);


// import { checkPermission, requestPermission, ensurePermission, PERMISSION_TYPES } from './permissionsHelper';
// <Button title="Request Location Permission" onPress={() => ensurePermission('location')} />
// const requestAllPermissions = async () => {
//     for (const type of PERMISSION_TYPES) {
//       await ensurePermission(type);
//     }
// };

