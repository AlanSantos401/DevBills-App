import { ScrollView, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GoogleLoginButton from "../components/GoogleLoginButton";

import { GoogleSignin, isSuccessResponse, User } from "@react-native-google-signin/google-signin";
import { useState } from "react";
import { router } from "expo-router";

GoogleSignin.configure({
  iosClientId: "",
})

export default function Login() {
const [auth, setAuth] = useState<User | null>(null)


async function handleGoogleSignIn() {
  try {
await GoogleSignin.hasPlayServices()
const response = await GoogleSignin.signIn()

  if(isSuccessResponse(response)) {
    const user = response.data
    
    setAuth(user)


    router.push({
      pathname: "/dashboard",
      params: {user: JSON.stringify(user)}
    })
  }

  } catch(error) {
    console.log(error)
  }
}


  return (
    <SafeAreaView className="flex-1 p-5 bg-gray-200">
      <StatusBar barStyle={"dark-content"} />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 ">
        <View className="min-h-screen flex items-center justify-center ">
          <View className="w-full items-center justify-center">
            <Text className="text-center text-4xl font-extrabold text-gray-900">DevBills</Text>
            <Text className="mt-2 text-center text-base text-gray-600">Gerencie as finanças de forma simples e efeciente</Text>
          </View>
          <View className="mt-8 bg-white items-center justify-center py-8 px-4 shadow-md rounded-lg space-y-6 ">
            <View className="mb-6">
              <Text className="text-lg font-medium text-gray-900 text-center">
                Faça login para continuar
              </Text>
              <Text className="mt-1 text-sm text-gray-600 text-center">
                Acesse sua conta para começar a gerenciar suas financas
              </Text>
              <GoogleLoginButton onPress={handleGoogleSignIn} />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}