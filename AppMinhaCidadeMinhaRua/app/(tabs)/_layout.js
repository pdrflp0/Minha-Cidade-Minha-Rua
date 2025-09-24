import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
// AQUI ESTÁ A CORREÇÃO: Adicionamos o TouchableOpacity
import { StyleSheet, TouchableOpacity } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      tabBarBackground={() => (
        <BlurView
          intensity={95} tint="light"
          style={{ ...StyleSheet.absoluteFillObject, overflow: 'hidden', borderRadius: 35 }}
        />
      )}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          position: 'absolute', bottom: 30, left: 20, right: 20,
          height: 65, backgroundColor: 'transparent', borderRadius: 35,
          borderTopWidth: 0, elevation: 0,
        },
      }}
    >
      <Tabs.Screen
        name="Mapa"
        options={{
          title: 'Início',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
          headerShown: true,
          headerTransparent: true,
          headerTitle: '',
          headerStyle: { backgroundColor: 'transparent' },
          headerShadowVisible: false,
          headerRight: () => (
            <BlurView 
              style={{
                width: 50, height: 50, borderRadius: 20, 
                marginRight: 15, overflow: 'hidden'
              }} 
              intensity={90} tint="light"
            >
              {/* Este componente agora será reconhecido */}
              <TouchableOpacity style={{ flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                <Ionicons name="options-outline" size={28} color="#333" />
              </TouchableOpacity>
            </BlurView>
          ),
        }}
      />
      <Tabs.Screen
        name="Ocorrencia"
        options={{
          title: 'Status',
          tabBarIcon: ({ color, size }) => <Ionicons name="document-text" size={size} color={color} />,
          headerShown: true,
        }}
      />
      <Tabs.Screen
        name="Ajustes"
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color, size }) => <Ionicons name="settings" size={size} color={color} />,
          headerShown: true,
        }}
      />
    </Tabs>
  );
}