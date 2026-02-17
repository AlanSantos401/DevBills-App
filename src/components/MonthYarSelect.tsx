import { View, Text, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { ChevronLeft, ChevronRight } from "lucide-react-native";

interface MonthYearSelectProps {
  month: number;
  year: number;
  onMonthChange: (month: number) => void;
  onYearChange: (year: number) => void;
}

const monthNames: readonly string[] = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const MonthYearSelect = ({
  month,
  year,
  onMonthChange,
  onYearChange,
}: MonthYearSelectProps) => {
  const currentYear = new Date().getFullYear();

  const years: number[] = Array.from(
    { length: 11 },
    (_, i) => currentYear - 5 + i
  );

  const handleNextMonth = (): void => {
    if (month === 12) {
      onMonthChange(1);
      onYearChange(year + 1);
    } else {
      onMonthChange(month + 1);
    }
  };

  const handlePrevMonth = (): void => {
    if (month === 1) {
      onMonthChange(12);
      onYearChange(year - 1);
    } else {
      onMonthChange(month - 1);
    }
  };

  return (
    <View className="flex-row items-center justify-between gap-2 bg-gray-900 rounded-lg p-3 border border-gray-700">
      
      <TouchableOpacity
        onPress={handlePrevMonth}
        className="p-1 rounded-full"
      >
        <ChevronLeft size={22} color="#fff" />
      </TouchableOpacity>

      <View className="flex-row items-center gap-4">

        <View className="bg-gray-800 border border-gray-700 rounded-md">
          <Picker
            selectedValue={month}
            onValueChange={(value) => onMonthChange(Number(value))}
            dropdownIconColor="#fff"
            style={{ color: "#fff", width: 140, height: 50, fontSize: 10,  paddingVertical: 0 }}
          >
            {monthNames.map((name, index) => (
              <Picker.Item
                key={name}
                label={name}
                value={index + 1}
              />
            ))}
          </Picker>
        </View>

        <View className="bg-gray-800 border border-gray-700 rounded-md">
          <Picker
            selectedValue={year}
            onValueChange={(value) => onYearChange(Number(value))}
            dropdownIconColor="#fff"
            style={{ color: "#fff", width: 100, height: 50, fontSize: 10, paddingVertical: 0}}
          >
            {years.map((yearValue) => (
              <Picker.Item
                key={yearValue}
                label={String(yearValue)}
                value={yearValue}
              />
            ))}
          </Picker>
        </View>

      </View>

      <TouchableOpacity
        onPress={handleNextMonth}
        className="p-2 rounded-full"
      >
        <ChevronRight size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default MonthYearSelect;
