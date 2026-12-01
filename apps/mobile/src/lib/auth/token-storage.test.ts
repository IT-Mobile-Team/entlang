import { clearTokens, getTokens, saveTokens } from './token-storage';

jest.mock('expo-secure-store', () => {
  const store = new Map<string, string>();
  return {
    setItemAsync: jest.fn(async (key: string, value: string) => {
      store.set(key, value);
    }),
    getItemAsync: jest.fn(async (key: string) => store.get(key) ?? null),
    deleteItemAsync: jest.fn(async (key: string) => {
      store.delete(key);
    }),
  };
});

describe('token storage', () => {
  it('returns null when nothing is saved', async () => {
    expect(await getTokens()).toBeNull();
  });

  it('saves, reads and clears tokens', async () => {
    await saveTokens({ accessToken: 'a', refreshToken: 'r' });
    expect(await getTokens()).toEqual({ accessToken: 'a', refreshToken: 'r' });

    await clearTokens();
    expect(await getTokens()).toBeNull();
  });
});
