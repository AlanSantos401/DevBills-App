import { ArrowUp, Calendar, TrendingUp, Wallet } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Dimensions, ScrollView, StatusBar, Text, useColorScheme, View } from "react-native";
import { PieChart } from "react-native-chart-kit";

import { SafeAreaView } from "react-native-safe-area-context";
import { BarChartCustom } from "../components/BarChartCustom";
import Card from "../components/Card";
import Footer from "../components/Footer";
import Header from "../components/Header";
import MonthYearSelect from "../components/MonthYearSelect";
import {
  getTransactionsMonthly,
  getTransactionsSummary,
} from "../services/transactionsService";
import type { MonthlyItem, TransactionSummary } from "../types/transactions";
import { formatCurrency } from "../utils/formatters";

const screenWidth = Dimensions.get("window").width;

const InitialSummary: TransactionSummary = {
  balance: 0,
  totalIncomes: 0,
  totalExpenses: 0,
  expenseCategory: [],
};

const Dashboard = () => {
  const currentDate = new Date();
  const [year, setYear] = useState(currentDate.getFullYear());
  const [month, setMonth] = useState(currentDate.getMonth() + 1);
  const [summary, setSummary] = useState<TransactionSummary>(InitialSummary);
  const [monthlyItemsData, setMonthlyItemsData] = useState<MonthlyItem[]>([]);

  const colorScheme = useColorScheme()
  const isDarkMode = colorScheme === "dark"

  useEffect(() => {
    async function loadSummary() {
      const response = await getTransactionsSummary(month, year);
      setSummary(response);
    }
    loadSummary();
  }, [month, year]);

  useEffect(() => {
    async function loadMonthly() {
      const response = await getTransactionsMonthly(month, year, 4);
      setMonthlyItemsData(response.history);
    }
    loadMonthly();
  }, [month, year]);

  const pieData = summary.expenseCategory.map((item) => ({
    name: item.categoryName,
    amount: item.amount,
    color: item.categoryColor,
    legendFontColor: "#fff",
    legendFontSize: 12,
  }));

  const barData = {
    labels: monthlyItemsData.map((item) => item.name),
    datasets: [
      {
        data: monthlyItemsData.map((item) => item.expenses),
        color: (opacity = 1) => `rgba(255, 99, 132, ${opacity})`, 
      },
      {
        data: monthlyItemsData.map((item) => item.income),
        color: (opacity = 1) => `rgba(55, 227, 89, ${opacity})`, 
      },
    ],
  };

  return (
    <SafeAreaView className="flex-1">
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
      <ScrollView className="flex-1 bg-gray-950">
        <Header />
        <View className="p-4">
          <View className="mt-6 mb-6 ">
            <Text className="text-2xl font-bold text-white mb-4">Dashboard</Text>
            <MonthYearSelect
              month={month}
              year={year}
              onMonthChange={setMonth}
              onYearChange={setYear}
            />
          </View>

          <View className="gap-4 mb-6">
            <Card icon={<Wallet size={20} color="#22c55e" />} title="Saldo">
              <Text
                className={`text-2xl font-bold mt-2 ${summary.totalIncomes - summary.totalExpenses > 0
                  ? "text-green-500"
                  : "text-red-400"
                  }`}
              >
                {formatCurrency(summary.totalIncomes - summary.totalExpenses)}
              </Text>
            </Card>


            <Card icon={<ArrowUp size={20} color="#22c55e" />} title="Receitas">
              <Text className="text-2xl font-bold mt-2 text-green-500">
                {formatCurrency(summary.totalIncomes)}
              </Text>
            </Card>

            <Card icon={<Wallet size={20} color="#ef4444" />} title="Despesas">
              <Text className="text-2xl font-bold mt-2 text-red-500">
                {formatCurrency(summary.totalExpenses)}
              </Text>
            </Card>
          </View>

          <Card
            className="mb-6"
            icon={<TrendingUp size={19} color="#ef4444" />}
            title="Despesas por categoria"
          >
            {pieData.length > 0 ? (
              <PieChart
                data={pieData}
                width={screenWidth - 40}
                height={205}
                chartConfig={{ color: () => "#fff" }}
                accessor="amount"
                backgroundColor="transparent"
                paddingLeft="5"
              />
            ) : (
              <Text className="text-gray-400 text-center mt-4">
                Nenhuma despesa registrada nesse período
              </Text>
            )}
          </Card>


          <Card icon={<Calendar size={20} color="#2BC348" />} title="Histórico Mensal" className="mb-6">
            {monthlyItemsData.length > 0 ? (
              <BarChartCustom data={monthlyItemsData.slice(-3)} />
            ) : (
              <Text className="text-gray-400 text-center mt-4">
                Nenhuma movimentação nesse período
              </Text>
            )}
          </Card>
        </View>
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Dashboard;
