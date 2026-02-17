import { api } from "./api";

export async function loginWithGoogle(idToken: string) {
  const response = await api.post("/auth/google", {
    idToken,
  });

  return response.data; // { token, user }
}
