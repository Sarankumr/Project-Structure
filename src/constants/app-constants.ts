import { Platform } from "react-native";
import Config from "react-native-config";


export const ENV={
    DEV: 'dev',
    PROD: 'prod'
}

export const AppConstants = {
    s3Url: Config.S3_URL,
    tenantId: Config.TENANT_ID,
    environment: Config.API_ENV,
    appVersion: Platform.select({
        android: Config.CONFIG_ANDROID_VERSION,
        ios: Config.MARKETING_VERSION
    }) ?? "1.0.0"
}
