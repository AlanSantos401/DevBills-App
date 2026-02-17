import { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { loginWithGoogle } from "../services/authService";
import {
  GoogleSignin,
  isSuccessResponse,
  SignInResponse,
} from "@react-native-google-signin/google-signin";
import { configureGoogle } from "../config/google";
import { AuthState } from "../types/auth";


interface AuthContextProps {
  authState: AuthState;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps>(
  {} as AuthContextProps
);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    error: null,
    loading: false,
  });

  useEffect(() => {
    configureGoogle();
  }, []);

  async function signInWithGoogle() {
    await GoogleSignin.hasPlayServices();

    const response: SignInResponse = await GoogleSignin.signIn();

    if (!isSuccessResponse(response)) {
      throw new Error("Login cancelado");
    }

    const { idToken } = await GoogleSignin.getTokens();

    if (!idToken) {
      throw new Error("idToken não encontrado");
    }

    const { token, user } = await loginWithGoogle(idToken);

    await SecureStore.setItemAsync("jwtToken", token);

    setAuthState({
      user,
      error: null,
      loading: false,
    });
  }

  async function logout() {
    await SecureStore.deleteItemAsync("jwtToken");

    setAuthState({
      user: null,
      error: null,
      loading: false,
    });
  }

  return (
    <AuthContext.Provider
      value={{ authState, signInWithGoogle, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  return useContext(AuthContext);
}
