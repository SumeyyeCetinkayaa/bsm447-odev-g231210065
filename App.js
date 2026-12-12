
import React from "react";

import {
  NavigationContainer,
  DarkTheme,
} from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

import ListScreen from "./screens/ListScreen";
import DetailScreen from "./screens/DetailScreen";
import SavedScreen from "./screens/SavedScreen";

import { SavedProvider, useSaved } from "./context/SavedContext";
import { COLORS } from "./theme/colors";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Uygulamanın ana teması, renk paletini ve stilini tanımlar
const AppTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.card,
    text: COLORS.text,
    border: COLORS.border,
    notification: COLORS.dead,
  },
};
// Ana sekme navigasyonu, karakter listesi ve kaydedilenler ekranlarını içerir
function MainTabs() {
  const { savedCharacters } = useSaved();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
  headerShown: false,

  tabBarActiveTintColor: COLORS.primary,
  tabBarInactiveTintColor: COLORS.textSecondary,

  tabBarStyle: {
    backgroundColor: COLORS.card,
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    height: 78,
    paddingTop: 8,
    paddingBottom: 8,
  },

  tabBarLabelStyle: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 2,
  },

  tabBarItemStyle: {
    paddingVertical: 4,
  },

  tabBarIconStyle: {
    marginTop: 2,
  },

  tabBarIcon: ({ focused, color, size }) => {
    let iconName;

    if (route.name === "List") {
      iconName = focused ? "people" : "people-outline";
    } else if (route.name === "Saved") {
      iconName = focused ? "bookmark" : "bookmark-outline";
    }

    return (
      <Ionicons
        name={iconName}
        size={size}
        color={color}
      />
    );
  },
})}
    >
      <Tab.Screen
        name="List"
        component={ListScreen}
        options={{
          title: "Karakterler",
          tabBarLabel: "Liste",
        }}
      />

      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          title: "Kaydedilenler",
          tabBarLabel: "Kaydedilenler",

          tabBarBadge:
            savedCharacters.length > 0
              ? savedCharacters.length
              : undefined,

          tabBarBadgeStyle: {
            backgroundColor: COLORS.primary,
            color: COLORS.background,
            fontSize: 11,
            fontWeight: "bold",
          },
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedProvider>

        <StatusBar style="light" />

        <NavigationContainer theme={AppTheme}>
          <Stack.Navigator
            screenOptions={{
              headerStyle: {
                backgroundColor: COLORS.background,
              },

              headerTintColor: COLORS.primary,

              headerTitleStyle: {
                fontWeight: "bold",
                fontSize: 17,
                color: COLORS.text,
              },

              headerShadowVisible: false,
              headerTitleAlign: "center",

              contentStyle: {
                backgroundColor: COLORS.background,
              },

              animation: "slide_from_right",
            }}
          >
            <Stack.Screen
              name="MainTabs"
              component={MainTabs}
              options={{
                headerShown: false,
              }}
            />

            <Stack.Screen
              name="Detail"
              component={DetailScreen}
              options={{
                title: "Karakter Detayı",
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>

      </SavedProvider>
    </SafeAreaProvider>
  );
}
