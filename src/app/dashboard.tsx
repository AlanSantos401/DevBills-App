import { ScrollView, StatusBar, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { GoogleSignin, isSuccessResponse, User } from "@react-native-google-signin/google-signin";


export default function Dashboard() {
  const router = useRouter();
  const params = useLocalSearchParams<{ user: string }>();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (params.user) {
      try {
        const parsedUser: User = JSON.parse(params.user);
        setUser(parsedUser);
      } catch (error) {
        console.log("Erro ao parsear usuário:", error);
      }
    }
  }, [params.user]);

  if (!user) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-gray-200">
        <Text className="text-gray-800 text-lg">Carregando usuário...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <StatusBar barStyle="dark-content" />

      <ScrollView className="flex-1 p-5" showsVerticalScrollIndicator={false}>
        <View className="items-center justify-center mt-12">
          {user.user.photo && (
            <Image
              source={{ uri: user.user.photo }}
              className="w-24 h-24 rounded-full mb-4"
            />
          )}
          <Text className="text-2xl font-bold text-gray-900">
            {user.user.name}
          </Text>
          <Text className="text-gray-700 text-base">{user.user.email}</Text>
        </View>

        <View className="mt-12 p-6 bg-white rounded-lg shadow-md">
          <Text className="text-xl font-semibold text-gray-800 mb-2">
            Bem-vindo ao DevBills!
          </Text>
          <Text className="text-gray-600">
            Aqui você pode gerenciar suas finanças de forma simples e eficiente.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

