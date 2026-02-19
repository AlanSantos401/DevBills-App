import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { JSX } from "react";
import { ScrollView, StatusBar, Text, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../components/Button";

interface Feature {
  icon: JSX.Element;
  title: string;
  description: string;
}

export default function Home() {
  const router = useRouter()

  const colorScheme = useColorScheme()
  const isDarkMode = colorScheme === "dark"

  const festures: ReadonlyArray<Feature> = [
    {
      icon: <Feather name="dollar-sign" size={32} color="#37E359" />,
      title: "Controle Finaceiro",
      description:
        "Monitore suas despesas e receitas em um so lugar, com interface intuitiva e fácil de usar.",
    },
    {
      icon: <Feather name="trending-up" size={32} color="#37E359" />,
      title: "Relatórios",
      description:
        "Vizualize graficamente seus gastos e entenda para onde seu dinehiro  está indo.",
    },
    {
      icon: <Feather name="list" size={32} color="#37E359" />,
      title: "Categorias Personalizadas",
      description:
        "Organize suas tranzições em categorias para melhor análise.",
    },
    {
      icon: <Feather name="credit-card" size={32} color="#37E359" />,
      title: "Tansações Ilimitadas",
      description:
        "Adicione quantas transações quiser e mantenha um histórico completo de suas finanças.",
    },
  ]

  return (
    <SafeAreaView className="flex-1 bg-slate-900 p-5">
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">

        <View className="py-12">
          <View className="grid grid-cols-1 gap-12 items-center">
            <View className="">
              <Text className="text-4xl font-bold text-white mb-6">Gerencie suas finanças com o{" "}<Text className="text-green-400 font-bold">DevBills</Text>
              </Text>
              <Text className="text-lg text-white mb-8">Uma plataforma para você gerenciar suas finanças de forma
                simples e eficiente. Organize suas finanças pessoais ou de seu
                negócio com facilidade.</Text>
              <View className="flex-col space-y-4">
                <Button onPress={() => router.push("/login")}>
                  Começar Agora
                </Button>
              </View>
            </View>
          </View>
        </View>

        <View className="py-12 bg-gray-950 rounded-xl">
          <View className="px-6">
            <View className="grid grid-cols-1 justify-center items-center mb-10">
              <Text className="text-3xl font-bold text-white mb-4 text-center">Recurso do DevBills</Text>
              <Text className="text-xl text-center text-white max-w-2xl ">Nossa plataforma oferece tudo o que você precisa para manter
                suas fonanças organizada.</Text>
            </View>

            <View className="grid grid-cols-1 gap-8 ">
              {festures.map((Feature) => (
                <View
                  key={Feature.title}
                  className="bg-gray-800 p-6 rounded-xl hover:shadow-lg"
                >
                  <View className="mb-4 w-14 h-14 items-center justify-center self-start bg-green-600/10 p-2 rounded-full ">
                    {Feature.icon}
                  </View>
                  <Text className="text-xl font-semibold text-white mb-2">
                    {Feature.title}
                  </Text>
                  <Text className="text-gray-400">{Feature.description}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        <View className="py-12">
          <View className="bg-gray-900 p-8 rounded-xl  border border-gray-700">
            <Text className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Pronto para organizar suas finanças?</Text>
            <Text className="text-white text-opacity-90 max-w-2xl mx-auto mb-8 text-center">Comece a usar o DevBills hoje mesmo e tenha o controle total
              sobre seu dinheiro. É gratuito e fácil de usar!</Text>

            <Button onPress={() => router.push("/login")}>
              Criar conta Gratuita
            </Button>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}