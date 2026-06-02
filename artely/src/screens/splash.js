import React, { useEffect } from "react";
import { View } from "react-native";
import * as SplashScreen from "expo-splash-screen";

export default function SplashScreenComponent() {
  useEffect(() => {
    let mounted = true;
    const run = async () => {
      try {
        await SplashScreen.preventAutoHideAsync();
        // carregamentos iniciais aqui...
      } finally {
        if (mounted) await SplashScreen.hideAsync();
      }
    };
    run();
    return () => { mounted = false; };
  }, []);

  return <View />;
}
