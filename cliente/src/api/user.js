import { ENV } from "../Utils";

export class User {
  async getMe(accessToken) {
    try {
      const url = `${ENV.API_URL}/${ENV.ENDPOINTS.ME}`;
      const params = {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      };
      const response = await fetch(url, params);
      const result = await response.json();
      if (response.status !== 200) throw result;
      return result;
    } catch (error) {
      throw error;
    }
  }
  async updateAvatar(accessToken, imageUri) {
    try {
      const url = `${ENV.API_URL}/${ENV.ENDPOINTS.UPDATE_USER}`;
      const responseBlob = await fetch(imageUri);
      const blob = await responseBlob.blob();

      const formData = new FormData();
      formData.append("avatar", blob, "avatar.jpg");

      const params = {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
      };
      const response = await fetch(url, params);
      const result = await response.json();

      if (response.status !== 200) throw result;
      return result;
    } catch (error) {
      throw error;
    }
  }
}
