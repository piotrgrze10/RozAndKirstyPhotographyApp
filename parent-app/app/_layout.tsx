import { Stack } from "expo-router";
import { useColorScheme, Platform } from "react-native";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { PeachyColors } from "../constants/Colors";
import { CartProvider } from "../contexts/CartContext";

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Poppins: require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-SemiBold": require("../assets/fonts/Poppins-SemiBold.ttf"),
    "Sansation-Light": require("../assets/fonts/Sansation-Light.ttf"),
    "SixCaps-Regular": require("../assets/fonts/SixCaps-Regular.ttf"),
  });
  
  const [StripeProvider, setStripeProvider] = useState<any>(null);

  useEffect(() => {
    // Load Stripe only on mobile platforms
    if (Platform.OS !== 'web') {
      import("@stripe/stripe-react-native")
        .then((stripe) => {
          setStripeProvider(() => stripe.StripeProvider);
        })
        .catch((error) => {
          console.warn("Stripe React Native not available:", error);
        });
    }
  }, []);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      // Hide the splash screen after the fonts have loaded (or an error was received)
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Don't render anything until the fonts are loaded
  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Render the app with a fallback system font if there's an error
  const AppContent = (
    <CartProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          headerStyle: {
            backgroundColor: "#f9f9f9",
          },
          headerTintColor: PeachyColors.primary,
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="login"
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
            gestureEnabled: false,
          }}
        />
        <Stack.Screen
          name="cart"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="checkout"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </CartProvider>
  );

  // Wrap with StripeProvider only on mobile platforms
  if (Platform.OS !== 'web' && StripeProvider) {
    return (
      <StripeProvider
        publishableKey="pk_test_51SCkSHEVHe5Ok92DqwetFelom3K71SHC51eO6LvrAzMrYNv5Xd5p1lJxtMAFoTNwgSXKDuuqgI45voEyOIE6ffgr00styxv2El"
        merchantIdentifier="merchant.com.test"
        urlScheme="parentapp"
      >
        {AppContent}
      </StripeProvider>
    );
  }

  // Return app without Stripe for web
  return AppContent;
}
