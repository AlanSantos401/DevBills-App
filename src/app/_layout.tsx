import { Stack } from "expo-router"
import { AuthProvider } from "../context/AuthContext"
import "../styles/global.css"
import Toast from "react-native-toast-message"

export default function RootLayoutNav() {

  return (
    <AuthProvider>
      
      <Stack
        screenOptions={{
          headerShown: false
        }}
      />
      <Toast />
    </AuthProvider>
  )
}