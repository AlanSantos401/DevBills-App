import { ReactNode } from "react"
import { Text, TouchableOpacity, ActivityIndicator, View } from "react-native"

type ButtonVariants = "primary" | "outline" | "secondary" | "success" | "danger"

interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariants
  fullWidth?: boolean
  isLoading?: boolean
  disabled?: boolean
  onPress?: () => void
  className?: string
}

const Button = ({
  children,
  variant = "primary",
  fullWidth = false,
  isLoading = false,
  disabled = false,
  className = "",
  ...rest
}: ButtonProps) => {

  const variantClasses = {
    primary: "bg-primary-500",
    outline: "border border-primary-500 bg-transparent",
    secondary: "bg-gray-800",
    success: "bg-primary-500",
    danger: "bg-red-500",
  }

  const textColor = {
    primary: "text-[#051626]",
    outline: "text-green-500",
    secondary: "text-white",
    success: "text-[#051626]",
    danger: "text-white",
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={isLoading || disabled}
      className={`
        px-5 py-3 rounded-xl items-center justify-center
        ${variantClasses[variant]}
        ${fullWidth ? "w-full" : ""}
        ${(isLoading || disabled) ? "opacity-70" : ""}
        ${className}
      `}
      {...rest}
    >
      {isLoading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text className={`font-semibold ${textColor[variant]}`}>
          {children}
        </Text>
      )}
    </TouchableOpacity>
  )
}

export default Button
