import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { Save } from "lucide-react-native";
import React, { useEffect, useId, useState } from "react";
import {
  ActivityIndicator,
  ScrollView, StatusBar, Text,
  TextInput,
  TouchableOpacity, useColorScheme, View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Header from "../components/Header";
import TransactionsTypeSelector from "../components/TransactionsTypeSelector";
import { getCategories } from "../services/categoyService";
import { createTransaction } from "../services/transactionsService";
import { Category } from "../types/category";
import { createTransactionDTO, TransactionType } from "../types/transactions";


interface FormData {
  description: string;
  amount: string;
  date: string;
  categoryId: string;
  type: TransactionType;
}

const initialFormData = {
  description: "",
  amount: "",
  date: "",
  categoryId: "",
  type: TransactionType.EXPENSE,
};

export default function TransactionForm() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const formId = useId();
  const router = useRouter();

  const colorScheme = useColorScheme()
    const isDarkMode = colorScheme === "dark"


  useEffect(() => {
    const fetchCategories = async (): Promise<void> => {
      const response = await getCategories();

      setCategories(response);
    };

    fetchCategories();
  }, []);

  const filteredCategories = categories.filter(
    (category) => category.type === formData.type,
  );

  const validadeForm = (): boolean => {
    if (
      !formData.description ||
      !formData.amount ||
      !formData.date ||
      !formData.categoryId
    ) {
      setError("Todos os campos são obrigatórios.");
      return false;
    }

    if (Number(formData.amount) <= 0) {
      return false;
    }

    console.log("FormData:", formData);


    return true;
  };

  const handleTransactionType = (itemType: TransactionType): void => {
    setFormData((prev) => ({ ...prev, type: itemType }));
  };

  const handleDateChange = (text: string) => {
    const cleaned = text.replace(/\D/g, "");

    let formatted = cleaned;

    if (cleaned.length > 2) {
      formatted = cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    }

    if (cleaned.length > 4) {
      formatted =
        cleaned.slice(0, 2) +
        "/" +
        cleaned.slice(2, 4) +
        "/" +
        cleaned.slice(4, 8);
    }

    setFormData((prev) => ({
      ...prev,
      date: formatted,
    }));
  };


  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    if (!validadeForm()) {
      setLoading(false);
      return;
    }

    try {
      const [day, month, year] = formData.date.split("/");

      const formattedDate = new Date(
        Number(year),
        Number(month) - 1,
        Number(day)
      ).toISOString();

      const transactionData: createTransactionDTO = {
        description: formData.description,
        amount: Number(formData.amount),
        date: formattedDate,
        categoryId: formData.categoryId,
        type: formData.type,
      };

      console.log("Enviando:", transactionData);

      await createTransaction(transactionData);

      Toast.show({
        type: "success",
        text1: "Sucesso",
        text2: "Transação adicionada com sucesso!",
      });

      router.replace("/transactions")

    } catch (err) {
      Toast.show({
        type: "error",
        text1: "Erro",
        text2: "Erro ao adicionar transação.",
      });

    } finally {
      setLoading(false);
    }
  };



  const handleCancel = () => {
    router.replace("/transactions")
  };



  return (
    <SafeAreaView className="flex-1">
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      <View className="flex-1 justify-between">
        <ScrollView className="flex-1 bg-gray-950" contentContainerStyle={{ flexGrow: 1 }}>

          <Header />
          <View className=" p-4">

            <Text className="text-2xl font-bold mb-6 mt-6 text-gray-50">
              Nova Transação
            </Text>
            <Card className="p-4">
              {error && (
                <View className="flex-row items-center bg-red-700 border border-red-300 rounded-xl p-4 mb-6">
                  <Text className="text-red-700">{error}</Text>
                </View>
              )}

              <View className="mb-4">
                <Text className="mb-2 font-medium text-gray-50">
                  Tipo de Transação
                </Text>

                <TransactionsTypeSelector
                  value={formData.type}
                  onChange={handleTransactionType}
                />
              </View>

              <View className="mb-4">
                <Text className="mb-2 font-medium text-gray-50">Descrição</Text>
                <TextInput
                  className="border border-gray-300 text-gray-400 rounded-lg px-4 py-3"
                  placeholder="Ex: Supermercado"
                  value={formData.description}
                  onChangeText={(text) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: text,
                    }))
                  }
                />
              </View>

              <View className="mb-4">
                <Text className="mb-2 font-medium text-gray-50">Valor</Text>
                <TextInput
                  className="border border-gray-400 text-gray-400 rounded-lg px-4 py-3"
                  keyboardType="decimal-pad"
                  placeholder="0.00"
                  value={formData.amount}
                  onChangeText={(text) => {
                    const cleaned = text.replace(/[^0-9.]/g, "");
                    const parts = cleaned.split(".");
                    if (parts.length > 2) return;

                    setFormData((prev) => ({
                      ...prev,
                      amount: cleaned,
                    }));
                  }}
                />

              </View>

              <View className="mb-4">
                <Text className="mb-2 font-medium text-gray-50">Data</Text>
                <TextInput
                  className="border border-gray-300 text-gray-400 rounded-lg px-4 py-3"
                  placeholder="dd/mm/aaaa"
                  keyboardType="numeric"
                  maxLength={10}
                  value={formData.date}
                  onChangeText={handleDateChange}
                />
              </View>

              <View className="mb-4">
                <Text className="mb-2 font-medium text-gray-50">Categoria</Text>

                <View className="border border-gray-300 rounded-lg">
                  <Picker
                    selectedValue={formData.categoryId}
                    onValueChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        categoryId: value,
                      }))
                    }
                  >
                    <Picker.Item
                      label="Selecione uma categoria"
                      value=""
                    />
                    {filteredCategories.map((category) => (
                      <Picker.Item
                        key={category.id}
                        label={category.name}
                        value={category.id}
                      />
                    ))}
                  </Picker>
                </View>
              </View>

              <View className="flex-row justify-end mt-6 gap-3">
                <TouchableOpacity
                  className=" px-5 py-3 rounded-lg border border-green-600"
                  onPress={handleCancel}
                >
                  <Text className="font-semibold text-green-600">Cancelar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  className={`px-5 py-3 rounded-lg ${formData.type === TransactionType.EXPENSE
                    ? "bg-red-600"
                    : "bg-green-600"
                    }`}
                  onPress={handleSubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <View className="flex flex-row gap-2 items-center justify-center">
                      <Save className="h-4 w-4 mr-2" color="#ffffff" />
                      <Text className="text-white font-semibold">
                        Salvar
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            </Card>
          </View>
        </ScrollView>
        <Footer />
      </View>
    </SafeAreaView>
  );

}