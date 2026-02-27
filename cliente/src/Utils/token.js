import { jwtDecode } from "jwt-decode";

export function hasExpiredToken(token) {
  const { exp } = jwtDecode(token);
  const currentDate = new Date().getDate();
  if (exp <= currentDate) {
    return true;
  }
  console.log(exp);
  return false;
}
