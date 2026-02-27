import * as ImagePicker from "expo-image-picker";
import { Text, TouchableOpacity, View } from "react-native";
import { User } from "../../../api";
import { styles } from "./Options.styles";

export function Options(props) {
  const { accessToken, logout, updateUser } = props;

  const openGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      quality: 1,
    });
    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      try {
        const userApi = new User();
        const updateData = await userApi.updateAvatar(accessToken, imageUri);
        updateUser("avatar", updateData.avatar);
        alert("Foto actualizada correctamente");
      } catch (error) {
        console.log("Error al subir imagen", error);
      }
    }
  };

  return (
    <View style={styles.content}>
      <TouchableOpacity style={styles.item} onPress={openGallery}>
        <Text style={styles.Text}>Cambiar foto de Perfil</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item}>
        <Text style={styles.Text}>Cambiar Nombre</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item}>
        <Text style={styles.Text}>Cambiar Apellido</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.item, styles.itemClose]}
        onPress={logout}
      >
        <Text style={styles.TextClose}>Cerrando el ortito</Text>
      </TouchableOpacity>
    </View>
  );
}
