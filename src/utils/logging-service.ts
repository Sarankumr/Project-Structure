import analytics from '@react-native-firebase/analytics';

export async function logUserLogin(eventName: string, phone: string) {
  try {
    await analytics().logAppOpen();
    await analytics().logEvent(eventName, {
      phoneNumber: phone,
    });
    console.log('analytics', `Event ${eventName} logged with phone ${phone}`);
  } catch (error) {
    console.log('logUserLogin error', error);
  }
}

export async function logAnalytics(eventName: string, info: any) {
  try {
    await analytics().logEvent(eventName, {
      info,
    });
  } catch (error) {
    console.log('logAnalytics error', error);
  }
}

export async function dexTrack(
  eventName: string,
  screenName: string,
  action: string,
  purpose?: any
) {
  try {
    await analytics().logEvent(eventName, {
      screen: screenName,
      action,
      purpose: purpose ?? '',
    });
  } catch (error) {
    console.log('dexTrackCatch', error);
  }
}

export enum AppEvents {
  ButtonClick = 'button_click',
  URLClick = 'url_click',
}
