import { Feather } from "@expo/vector-icons";
import { usePathname, useRouter, type Href } from "expo-router";
import { LogOut, Menu, X } from "lucide-react-native";
import { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const { authState, logout } = useAuth();
  const user = authState.user;

  const router = useRouter();
  const pathname = usePathname();

  const isAuthenticated = !!user;

  const navLinks: { name: string; path: Href }[] = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Transações", path: "/transactions" },
  ];

  const handleNavigation = (path: Href) => {
    setIsOpen(false);
    router.push(path);
  };

  const handleSignOut = async () => {
    setIsOpen(false);
    await logout();
    router.replace("/");
  };

  const renderAvatar = () => {
    if (!user) return null;

    const firstLetter =
      user.name && user.name.length > 0
        ? user.name.charAt(0).toUpperCase()
        : "";

    return (
      <View className="w-8 h-8 rounded-full overflow-hidden bg-gray-800 items-center justify-center">
        {user.avatar && !avatarError ? (
          <Image
            source={{ uri: user.avatar }}
            className="w-full h-full"
            onError={() => setAvatarError(true)}
          />
        ) : (
          <Text className="text-white font-bold">{firstLetter}</Text>
        )}
      </View>
    );
  };

  return (
    <View className="w-full bg-gray-900 border-b border-gray-700 px-4 py-4">
      <View className="flex-row justify-between items-center">
        
        <View className="flex flex-row gap-2">

        <Feather name="activity" size={20} color="#37E359" />

        <Text className="text-primary-500 text-xl font-bold">
          DevBills
        </Text>
      </View>

        {isAuthenticated && (
          <TouchableOpacity onPress={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X size={24} color="#fff" />
            ) : (
              <Menu size={24} color="#fff" />
            )}
          </TouchableOpacity>
        )}
      </View>

      {isOpen && isAuthenticated && (
        <View className="mt-4">
          {navLinks.map((link) => (
            <TouchableOpacity
              key={link.name}
              onPress={() => handleNavigation(link.path)}
            >
              <Text
                className={`py-2 ${pathname === link.path
                    ? "text-primary-500"
                    : "text-gray-400"
                  }`}
              >
                {link.name}
              </Text>
            </TouchableOpacity>
          ))}

          <View className="flex-row items-center justify-between mt-4 border-t border-gray-700 pt-4">
            <View className="flex-row items-center gap-2">
              {renderAvatar()}
              <Text className="text-white">{user?.name}</Text>
            </View>

            <TouchableOpacity onPress={handleSignOut}>
              <LogOut size={22} color="#ef4444" />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}
