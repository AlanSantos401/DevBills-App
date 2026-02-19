import { View, Text, TouchableOpacity } from "react-native";
import { TransactionType } from "../types/transactions";

interface TransactionsTypeSelectorProps {
  value: TransactionType;
  id?: string;
  onChange: (value: TransactionType) => void;
}

const TransactionsTypeSelector = ({
  value,
  onChange,
}: TransactionsTypeSelectorProps) => {
  const transactionsTypeButtons = [
    {
      type: TransactionType.EXPENSE,
      label: "Despesa",
      activeButton: "bg-red-500 border-red-500",
      inactiveButton: "bg-transparent border-red-300",
      activeText: "text-white",
      inactiveText: "text-red-500",
    },
    {
      type: TransactionType.INCOME,
      label: "Receita",
      activeButton: "bg-green-500 border-green-500",
      inactiveButton: "bg-transparent border-green-300",
      activeText: "text-white",
      inactiveText: "text-green-500",
    },
  ];

  return (
    <View className="flex-row gap-4">
      {transactionsTypeButtons.map((item) => {
        const isActive = value === item.type;

        return (
          <TouchableOpacity
            key={item.type}
            activeOpacity={0.8}
            onPress={() => onChange(item.type)}
            className={`flex-1 border rounded-md py-3 items-center justify-center ${
              isActive ? item.activeButton : item.inactiveButton
            }`}
          >
            <Text
              className={`font-semibold ${
                isActive ? item.activeText : item.inactiveText
              }`}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default TransactionsTypeSelector;
