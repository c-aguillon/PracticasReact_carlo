import { createContext, useEffect, useState } from "react";
import { Auth, User } from "../api";
import { disconnectSocket, hasExpiredToken, initSockets } from "../Utils";

const userController = new User();
const authController = new Auth();

export const AuthContext = createContext();

export function AuthProvider(props) {
  const { children } = props;
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const accessToken = await authController.getAccessToken();
      const refreshToken = await authController.getRefreshToken();

      if (!accessToken || !refreshToken) {
        // No hay sesión, nos aseguramos de limpiar todo
        await logout();
        setLoading(false);
        return;
      }

      if (hasExpiredToken(accessToken)) {
        if (hasExpiredToken(refreshToken)) {
          await logout();
          setLoading(false);
          return;
        } else {
          await reLogin(refreshToken);
        }
      } else {
        // Token válido: Logueamos al usuario y el socket se conectará dentro de login()
        await login(accessToken);
      }

      setLoading(false);
    })();
  }, []);

  const reLogin = async (refreshToken) => {
    try {
      const { accessToken } =
        await authController.refreshAccessToken(refreshToken);
      await authController.setAccessToken(accessToken);
      await login(accessToken);
    } catch (error) {
      console.error("Error en reLogin:", error);
      await logout();
    }
  };

  const login = async (accessToken) => {
    try {
      setLoading(true);
      const response = await userController.getMe(accessToken);

      setUser(response);
      setToken(accessToken);

      // IMPORTANTE: Conectamos el socket solo cuando ya tenemos al usuario
      initSockets();

      setLoading(false);
    } catch (error) {
      console.error("Error en login:", error);
      setLoading(false);
    }
  };

  const logout = async () => {
    // 1. Limpiamos estados de React
    setUser(null);
    setToken(null);

    // 2. Eliminamos tokens del almacenamiento físico
    await authController.removeToken();

    // 3. Cortamos la conexión del socket (esto activará el console.log en tu server)
    disconnectSocket();
  };

  const updateUser = async (key, value) => {
    setUser({
      ...user,
      [key]: value,
    });
  };

  const data = {
    accessToken: token,
    user,
    login,
    logout,
    updateUser,
  };

  // Mientras verifica la sesión inicial, no renderizamos la app para evitar flashes de contenido
  if (loading) return null;

  return <AuthContext.Provider value={data}>{children}</AuthContext.Provider>;
}
