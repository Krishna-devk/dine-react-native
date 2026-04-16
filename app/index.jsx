import { useRouter } from "expo-router";
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../assets/images/dinetimelogo.png";

export default function App() {
  const router = useRouter();
  return (
    <SafeAreaView className="bg-[#211e1e]">
      <StatusBar barStyle={'light-content'} />
      <ScrollView contentContainerStyle={{ height: '100%' }}>
        <View className="w-full h-full flex justify-center items-center m-2">
          <Image source={logo} style={{ width: 300, height: 300, resizeMode: 'contain' }} />
          <View className="flex flex-col items-center">
            <Text className="text-white text-2xl font-bold">Welcome to Dine Time</Text>
            <Text className="text-white text-lg font-bold">Book your table now</Text>
          </View>
          <View className="w-3/4">

            <TouchableOpacity onPress={() => router.push('/(tabs)')} className="bg-[#f49b33] px-4 py-2 my-4 rounded-lg">
              <Text className="text-black text-xl font-semibold text-center">Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/(tabs)')} className="bg-[#211e1e] px-4 py-2 my-4 rounded-lg">
              <Text className="text-[#f49b33] border-[#f49b33] border text-xl font-semibold text-center">Guest User</Text>
            </TouchableOpacity>
          </View>
          <View className="flex-row items-center justify-center w-3/4 self-center my-4">
            <View className="flex-1 h-[2px] bg-[#f49b33]" />
            <Text className="text-white px-3 font-bold">OR</Text>
            <View className="flex-1 h-[2px] bg-[#f49b33]" />
          </View>
          <TouchableOpacity>
            <Text className="text-white text-lg font-bold">Already a user ? <Text className="text-[#f49b33]" onPress={() => router.push('/signin')}>Login</Text>  </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}