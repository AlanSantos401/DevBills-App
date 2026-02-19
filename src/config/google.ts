import { GoogleSignin } from "@react-native-google-signin/google-signin";

export function configureGoogle() {
  GoogleSignin.configure({
    iosClientId:
      "",
    webClientId:
      "",
  });
}
