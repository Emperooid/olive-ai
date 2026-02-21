import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-red-100">
      <View className="bg-white p-8 rounded-xl shadow-lg">
        <Text className="text-3xl font-bold text-green-900 mb-4">
          NativeWind Test!
        </Text>
        <Text className="text-lg text-red-700 text-center">
          If you see colors and styling, NativeWind is working! 🎉
        </Text>
      </View>
    </View>
  );
}
