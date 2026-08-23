import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as Font from 'expo-font';
import * as SplashScreen from 'expo-splash-screen'; // Use splash screen methods

import LandingPage from './LoginSignupScreen/landingpagescreen';
import SignInScreen from './LoginSignupScreen/signinscreen';
import SignUpScreen from './LoginSignupScreen/signupscreen';
import BeneficiaryHomeScreen from './BeneficiaryScreen/BeneficiaryHomeScreen';
import VerifyAccountScreen from './BeneficiaryScreen/VerifyAccountScreen';
import QR from './BeneficiaryScreen/QRScreen';
import BeneficiarySettings from './BeneficiaryScreen/BeneficiarySettingsScreen';
import AdminHomeScreen from './AdminScreen/AdminHomeScreen';
import EventScreen from './AdminScreen/EventScreen';
import CreateEventScreen from './AdminScreen/ManageEventScreen/CreateEventScreen';
import InventoryScreen from './AdminScreen/InventoryScreen';
import SendNotificationScreen from'./AdminScreen/SendNotificationScreen';
import ReportScreen from'./AdminScreen/ReportScreen';
import ManageUserScreen from './AdminScreen/ManageUserScreen';
import VolunteerAccountScreen from './AdminScreen/ManageUserScreen/VolunteerAccountScreen';
import ManageBeneficiaryScreen from './AdminScreen/ManageUserScreen/ManageBeneficiaryScreen';
import ManageVolunteerScreen from './AdminScreen/ManageUserScreen/ManageVolunteerScreen';
import PendingAccountScreen from './AdminScreen/ManageUserScreen/PendingAccountScreen';
import VolunteerHomeScreen from './VolunteerScreen/VolunteerHomeScreen';


const Stack = createStackNavigator();

export default function App() {

//START FONTS...
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    async function loadResources() {
      try {
        // Prevent the splash screen from hiding automatically
        await SplashScreen.preventAutoHideAsync();
        // Load fonts
        await Font.loadAsync({
          'KronaOne': require('./assets/fonts/KronaOne-Regular.ttf'),
          'Inter': require('./assets/fonts/Inter-VariableFont.ttf'),
          'Inter-Italic': require('./assets/fonts/Inter-Italic-VariableFont.ttf'),
        });
        setFontLoaded(true);
        // Hide the splash screen manually once the fonts are loaded
        await SplashScreen.hideAsync();
      } catch (e) {
        console.warn(e);
      }
    }

    loadResources();
  }, []);

  if (!fontLoaded) {
    // Return nothing while waiting for the font to load
    return null;
  }
// END FONTS...



  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Landing">
        <Stack.Screen name="Landing" component={LandingPage} options={{ headerShown: false }} />
        <Stack.Screen name="SignIn" component={SignInScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SignUp" component={SignUpScreen} options={{ headerShown: false }} />
        <Stack.Screen name="BeneficiaryHome" component={BeneficiaryHomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="VerifyAccount" component={VerifyAccountScreen} options={{ headerShown: false }} />
        <Stack.Screen name="QR" component={QR} options={{ headerShown: false }} />
        <Stack.Screen name="BeneficiarySettings" component={BeneficiarySettings} options={{ headerShown: false }} />
        <Stack.Screen name="AdminHome" component={AdminHomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Event" component={EventScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CreateEvent" component={CreateEventScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Inventory" component={InventoryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="SendNotification" component={SendNotificationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Report" component={ReportScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ManageUser" component={ManageUserScreen} options={{ headerShown: false }} />
        <Stack.Screen name="VolunteerAccount" component={VolunteerAccountScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ManageBeneficiary" component={ManageBeneficiaryScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ManageVolunteer" component={ManageVolunteerScreen} options={{ headerShown: false }} />
        <Stack.Screen name="PendingAccount" component={PendingAccountScreen} options={{ headerShown: false }} />
        <Stack.Screen name="VolunteerHome" component={VolunteerHomeScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
