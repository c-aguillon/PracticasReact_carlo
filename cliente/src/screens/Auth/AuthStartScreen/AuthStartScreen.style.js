import { StyleSheet } from "react-native";

export const styles = new StyleSheet.create({
  content: {
    flex: 1,
    margin: 20,
    justifyContent: "center",
  },

  img: {
    width: "100%",
    height: 400,
    resizeMode: "contain",
    marginVertical: 50,
  },

  title: {
    color: "#32c704",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  description: {
    color: "#fdfdfd",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 10,
  },
  btn: {
    marginTop: 5,
    backgroundColor: "#32c704",
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    paddingVertical: 12,
    borderRadius: 8,
  },
});
