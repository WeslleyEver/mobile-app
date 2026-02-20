import { SafeAreaView, Text, View } from "react-native";

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="flex-1 justify-center items-center px-6">
        <Text className="text-white text-3xl font-bold mb-4">
          Meu App 🚀
        </Text>

        <Text className="text-slate-400 text-center">
          Agora você controla totalmente o layout
        </Text>
      </View>
    </SafeAreaView>
  );
}
