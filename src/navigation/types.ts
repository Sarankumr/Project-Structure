import type { StackScreenProps } from '@react-navigation/stack';
import { Paths } from './paths';
import { RouteProp } from '@react-navigation/native';

export type RootStackParamList = {
  params: any;
  navigate(Permission: string, arg1: { userId: string; mobileNumber: string; }): unknown;
  [Paths.SplachScreen]: undefined;
  [Paths.BottomTabs]: undefined;
  [Paths.Otp]: { userId: string; mobileNumber: string };
  [Paths.Permission]: { userId: string; mobileNumber: string };
  [Paths.Pin]: { userId: string; mobileNumber: string };
  [Paths.Login]: undefined;
  [Paths.WebScreen]: undefined;
  [Paths.Menu]: undefined;
  [Paths.Settings]: undefined;
  [Paths.ContactUs]: undefined;
  [Paths.Promotions]: undefined;
  [Paths.ValidateContact]: undefined;
  [Paths.LinkAccountInfo]: undefined;
  [Paths.LinkAccount]: undefined;
  [Paths.LinkAccountStatus]: undefined;
  [Paths.DineList]: undefined;
  [Paths.DineDetails]: undefined;
  [Paths.CreatePIN]: undefined;
  [Paths.ClubInfoScreen]: undefined;
  [Paths.Profile]: undefined;
  [Paths.Rewards]: undefined;
  [Paths.OfferDetails]: undefined;
  [Paths.WinLoss]: undefined;
  [Paths.ViewWinLoss]: undefined;
  [Paths.ExternalWallet]: undefined;
  [Paths.Notifications]: undefined;
  [Paths.InboxDetail]: undefined;
  [Paths.Feedback]: undefined;
  [Paths.MyHost]: undefined;
  [Paths.ExperienceScreen]: undefined;
  [Paths.CommunicationPreference]: undefined;
  [Paths.VerifyEmailOtpScreen]: undefined;
  [Paths.Stay]: undefined;
  [Paths.Hotel]: undefined;
  [Paths.HotelDetail]: undefined;
  [Paths.Maintenance]: undefined;
  [Paths.AppUpdateScreen]: undefined;
  [Paths.MyReservation]: undefined;
  [Paths.ViewReceipt]: undefined;
  [Paths.KeyPickup]: undefined;
  [Paths.DigitalKey]: undefined;
  [Paths.MyKeys]: undefined;
  [Paths.PromotionsDetails]: undefined;
  [Paths.Events]: undefined;
  [Paths.EventDetails]: undefined;
  [Paths.ViewReservation]: undefined;
  [Paths.ReservationFind]: undefined;
  [Paths.Account]: undefined;
  [Paths.Home]: undefined;
  [Paths.Rewards]: undefined;
  [Paths.Promotions]: undefined;
  [Paths.Offer]: undefined;
  [Paths.Menu]: undefined;
  [Paths.More]: undefined;
  [Paths.ContactEmail]: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList { }
  }
}
export type RootScreenProps<
  S extends keyof RootStackParamList = keyof RootStackParamList,
> = StackScreenProps<RootStackParamList, S>;

export type AppRouteProps<Route extends keyof RootStackParamList> = RouteProp<RootStackParamList, Route>;
