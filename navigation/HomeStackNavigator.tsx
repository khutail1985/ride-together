import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RiderHomeScreen from "@/screens/RiderHomeScreen";
import DriverHomeScreen from "@/screens/DriverHomeScreen";
import SearchResultsScreen from "@/screens/SearchResultsScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { getCommonScreenOptions } from "@/navigation/screenOptions";

export type HomeStackParamList = {
  RiderHome: undefined;
  DriverHome: undefined;
  SearchResults: undefined;
  RideDetails: { rideId: string };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  const { theme, isDark } = useTheme();
  const { user } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark }),
      }}
    >
      <Stack.Screen
        name={user?.role === 'driver' ? 'DriverHome' : 'RiderHome'}
        component={user?.role === 'driver' ? DriverHomeScreen : RiderHomeScreen}
        options={{
          headerTitle: () => <HeaderTitle title="Ride Together" />,
        }}
      />
      <Stack.Screen
        name="SearchResults"
        component={SearchResultsScreen}
        options={{ headerTitle: "Available Rides" }}
      />
    </Stack.Navigator>
  );
}
