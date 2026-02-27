import { useFormik } from "formik";
import { Button, TextInput, View } from "react-native";

import { useNavigation } from "@react-navigation/native";
import { Auth } from "../../../api";
import { initialValues, validationSchema } from "./RegisterForm.form";
import { styles } from "./RegisterForm.styles";

const authController = new Auth();

export function RegisterForm() {
  const navigation = useNavigation();
  const formik = useFormik({
    initialValues: initialValues(),
    validationSchema: validationSchema(),
    validateOnChange: false,
    onSubmit: async (formValue) => {
      try {
        await authController.register(formValue.email, formValue.password);
        navigation.goBack();
      } catch (error) {
        console.error(error);
      }
    },
  });
  return (
    <View>
      <View style={styles.viewInput}>
        <TextInput
          placeholder="E-mail"
          style={[styles.input, formik.errors.email && styles.inputError]}
          variant="unstyled"
          autoCapitalize="none"
          value={formik.values.email}
          onChangeText={(text) => formik.setFieldValue("email", text)}
        />
      </View>
      <View style={styles.viewInput}>
        <TextInput
          placeholder="Password"
          style={[styles.input, formik.errors.password && styles.inputError]}
          variant="unstyled"
          secureTextEntry={true}
          value={formik.values.password}
          onChangeText={(text) => formik.setFieldValue("password", text)}
        />
      </View>
      <View style={styles.btnContainer}>
        <Button
          title="Crear cuenta"
          onPress={formik.handleSubmit}
          isLoading={formik.isSubmitting}
        />
      </View>
    </View>
  );
}
