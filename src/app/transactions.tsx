import { useRouter } from "expo-router";
import { AlertCircle, Plus, Trash2 } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, ScrollView, StatusBar, Text, TextInput, TouchableOpacity, useColorScheme, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Header from "../components/Header";
import MonthYearSelect from "../components/MonthYearSelect";
import { deleteTransaction, getTransactions } from "../services/transactionsService";
import { TransactionType, type Transaction } from "../types/transactions";
import { formatCurrency, formatDate } from "../utils/formatters";

const Transactions = () => {
  const currentDate = new Date();
  const [year, setYear] = useState<number>(currentDate.getFullYear());
  const [month, setMonth] = useState<number>(currentDate.getMonth() + 1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [deletingId, setDeletingId] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");
  const router = useRouter()

  const colorScheme = useColorScheme()
  const isDarkMode = colorScheme === "dark"



  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getTransactions({ year, month });
      setTransactions(data);
      setFilteredTransactions(data);
    } catch (err) {
      setError("Não foi possível carregar as transações. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await deleteTransaction(id);
      setFilteredTransactions(prev => prev.filter(t => t.id !== id));
      Toast.show({
        type: "success",
        text1: "Sucesso",
        text2: "Transação excluida com sucesso!",
      });
    } catch (err) {
      console.error(err);
      Toast.show({
        type: "error",
        text1: "Erro",
        text2: "Erro ao excluir a transação. Tente novamente.",
      });
    } finally {
      setDeletingId("");
    }
  };

  const confirmDelete = (id: string) => {
    Alert.alert(
      "Confirmação",
      "Tem certeza que deseja excluir esta transação?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: () => handleDelete(id) }
      ]
    );
  };

  useEffect(() => {
    fetchTransactions();
  }, [year, month]);

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    setFilteredTransactions(
      transactions.filter(t =>
        t.description.toLowerCase().includes(text.toLowerCase())
      )
    );
  };

  const renderItem = ({ item }: { item: Transaction }) => (
    <View className="flex-row items-center py-4 border-b border-gray-700">

      <View className="flex-1 pr-2">
        <Text
          className="text-white font-medium"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {item.description}
        </Text>

        <Text className="text-gray-400 text-xs mt-1">
          {formatDate(item.date)}
        </Text>
      </View>

      <Text
        className={`ml-2 font-semibold ${item.type === TransactionType.INCOME
            ? "text-green-500"
            : "text-red-500"
          }`}
      >
        {formatCurrency(item.amount)}
      </Text>

      <TouchableOpacity
        onPress={() => confirmDelete(item.id)}
        disabled={deletingId === item.id}
        className="ml-3"
      >
        {deletingId === item.id ? (
          <ActivityIndicator size="small" color="red" />
        ) : (
          <Trash2 className="w-4 h-4" color="#94A3B8" />
        )}
      </TouchableOpacity>
    </View>
  );


  return (
    <SafeAreaView className="flex-1">
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      <ScrollView className="flex-1 bg-gray-950">
        <Header />

        <View className="p-4">
          <View className="flex-row justify-between items-center mb-6 mt-4">
            <Text className="text-2xl font-bold text-white">Transações</Text>
            <TouchableOpacity className="bg-primary-500 px-4 py-2 rounded flex-row items-center" onPress={() => router.push("/transactionForm")}>
              <Plus className="w-5 h-5 mr-2" />
              <Text className="text-[#051626] font-semibold">Nova Transação</Text>
            </TouchableOpacity>
          </View>

          <View className="mb-6">
            <MonthYearSelect month={month} year={year} onMonthChange={setMonth} onYearChange={setYear} />
          </View>

          <Card className=" mb-6">
            <TextInput
              placeholder="Pesquisar transações..."
              placeholderTextColor="#888"
              value={searchText}
              onChangeText={handleSearchChange}
              className="bg-gray-800 text-white rounded-md px-3 py-2"
            />
          </Card>

          <Card className="overflow-auto">
            {loading ? (
              <View className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#FFD700" />
              </View>
            ) : error ? (
              <View className="text-center">
                <AlertCircle className="w-12 h-12 text-red-500 mb-2" />
                <Text className="text-red-400 text-center mb-4">{error}</Text>
                <TouchableOpacity onPress={fetchTransactions} className="bg-yellow-500 px-4 py-2 rounded">
                  <Text className="text-black font-semibold">Tente novamente</Text>
                </TouchableOpacity>
              </View>
            ) : filteredTransactions.length === 0 ? (
              <View className=" justify-center items-center">
                <Text className="text-gray-500 mb-4">Nenhuma transação encontrada.</Text>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                {filteredTransactions.map((item) => (
                  <View key={item.id}>
                    {renderItem({ item })}
                  </View>
                ))}
              </ScrollView>
            )}
          </Card>
        </View>
        <Footer />

      </ScrollView>
    </SafeAreaView>
  );
};

export default Transactions;
