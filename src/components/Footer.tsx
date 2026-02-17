import { Text, View } from "react-native";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <View className="w-full bg-gray-800 border-t border-gray-700 py-4">
        <Text className="text-sm text-gray-400 text-center">DevBills {currentYear} - Desenvolvido por{" "} <Text className="font-semibold">Alan dos Santos</Text></Text>
    </View>
  )
}