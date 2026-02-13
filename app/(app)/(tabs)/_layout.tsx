import { Tabs } from "expo-router";
import React from "react";
import IconSymbol from "@/components/IconSymbol";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color }) => <IconSymbol name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="hotel"
        options={{
          title: "Hotel",
          tabBarIcon: ({ color }) => <IconSymbol name="hotel" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => <IconSymbol name="person" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
