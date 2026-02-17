import { ReactNode } from "react";
import { View, Text, Pressable } from "react-native";

interface CardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  red?: boolean;
  glowEffect?: boolean;
  className?: string;
  onPress?: () => void;
}

const Card = ({
  children,
  title,
  subtitle,
  icon,
  red,
  glowEffect = false,
  className = "",
  onPress,
}: CardProps) => {
  const borderColor = red ? "border-red-600" : "border-gray-700";

  return (
    <Pressable
      onPress={onPress}
      className={`
        bg-gray-900 
        rounded-2xl 
        border 
        ${borderColor}
        p-6 
        ${glowEffect ? "shadow-lg" : ""}
        ${className}
      `}
      android_ripple={{ color: "#333" }}
    >
      {(title || icon) && (
        <View className="flex-row items-center space-x-3 mb-4 gap-2">
          {icon && (
            <View className="p-2 bg-primary-500/10 rounded-xl items-center justify-center">
              {icon}
            </View>
          )}

          {(title || subtitle) && (
            <View>
              {title && (
                <Text className="text-lg font-medium text-white">
                  {title}
                </Text>
              )}
              {subtitle && (
                <Text className="text-sm text-gray-400">
                  {subtitle}
                </Text>
              )}
            </View>
          )}
        </View>
      )}

      {children}
    </Pressable>
  );
};

export default Card;
