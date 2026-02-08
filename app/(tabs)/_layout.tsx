import { Tabs } from "expo-router";
import React  from "react";
import { Platform } from "react-native";
import IconSymbol from "../../components/IconSymbol";

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: Platform.select({
                    ios: {
                        position: 'absolute',
                    },
                    default: {},
                }),
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Lista",
                    tabBarIcon: ({ color }) => <IconSymbol name="list" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="agregar"
                options={{
                    title: "Responsive",
                    tabBarIcon: ({ color }) => <IconSymbol name="phone-portrait" size={24} color={color} />,
                }}
            />
            </Tabs>
    );
}