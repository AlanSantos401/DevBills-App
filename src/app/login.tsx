import { router } from "expo-router";
import { Alert, ScrollView, StatusBar, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GoogleLoginButton from "../components/GoogleLoginButton";
import { useAuth } from "../context/AuthContext";


export default function Login() {
  const { signInWithGoogle } = useAuth();

   const colorScheme = useColorScheme()
    const isDarkMode = colorScheme === "dark"

  async function handleLogin() {
    try {
      await signInWithGoogle();
      router.replace("/dashboard");
    } catch (error: any) {
      Alert.alert("Erro", error.message);
    }
  }


  return (
    <SafeAreaView className="flex-1 p-5 bg-gray-200">
     <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <View className="min-h-screen flex items-center justify-center">
          <View className="w-full items-center justify-center">
            <Text className="text-center text-4xl font-extrabold text-gray-900">
              DevBills
            </Text>
            <Text className="mt-2 text-center text-base text-gray-600">
              Gerencie as finanças de forma simples e eficiente
            </Text>
          </View>

          <View className="mt-8 bg-white items-center justify-center py-8 px-8 shadow-md rounded-lg">
            <Text className="text-lg font-medium text-gray-900 text-center">
              Faça login para continuar
            </Text>

            <Text className="mt-1 text-sm text-gray-600 text-center">
              Acesse sua conta para começar a gerenciar suas finanças
            </Text>

            <View className="mt-4 w-full">
              <GoogleLoginButton
                onPress={handleLogin}
              />
            </View>
            <Text className="mt-4 text-sm text-gray-600 text-center">
							Ao fazer login, você concorda com nossos termos de uso e
							política de privacidade
						</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
