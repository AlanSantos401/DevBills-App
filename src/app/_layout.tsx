import { Stack } from "expo-router"
import { AuthProvider } from "../context/AuthContext"
import "../styles/global.css"

export default function RootLayoutNav() {

  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerShown: false
        }}
      />
    </AuthProvider>
  )
}