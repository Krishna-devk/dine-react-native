import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import {Colors} from '../../assets/Color'
import Ionicons from '@expo/vector-icons/Ionicons';
const TabLayout = () => {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: Colors.PRIMARY,
      tabBarInactiveTintColor: Colors.dark.text,
      tabBarStyle: {
        backgroundColor: Colors.SECONDARY,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingBottom: 14,
        height: 75
        
      },
    }}>
        <Tabs.Screen name="index" options={{tabBarLabel: "Home",tabBarIcon: ({color,size}) => (
          <Ionicons name="home-sharp" size={size} color={color} />
        )}}/>
        <Tabs.Screen name="history" options={{tabBarLabel: "History",tabBarIcon: ({color,size}) => (
          <Ionicons name="time" size={size} color={color} />
        )}}/>
        <Tabs.Screen name="profile" options={{tabBarLabel: "Profile",tabBarIcon: ({color,size}) => (
          <Ionicons name="person" size={size} color={color} />
        )}}/>
    </Tabs>
  )
}

export default TabLayout

const styles = StyleSheet.create({})