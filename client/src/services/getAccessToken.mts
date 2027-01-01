export const getAccessToken = async (
  getAccessTokenSilently: () => Promise<string | undefined>
): Promise<string> => {
  const token = await getAccessTokenSilently();

  if (!token) {
    throw new Error("Unable to retrieve access token");
  }

  return token;
};
