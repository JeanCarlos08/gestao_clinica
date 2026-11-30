export interface SecureStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  clear(): void;
}

export class LocalStorageStorage implements SecureStorage {
  getItem(key: string): string | null {
    if (typeof localStorage === "undefined") return null;
    return localStorage.getItem(key);
  }

  setItem(key: string, value: string): void {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(key, value);
  }

  removeItem(key: string): void {
    if (typeof localStorage === "undefined") return;
    localStorage.removeItem(key);
  }

  clear(): void {
    if (typeof localStorage === "undefined") return;
    localStorage.clear();
  }
}

export class CookieStorage implements SecureStorage {
  constructor(
    private readonly prefix: string = "secure_",
    private readonly options: { httpOnly?: boolean; secure?: boolean; sameSite?: "lax" | "strict" | "none" } = {}
  ) {}

  getItem(key: string): string | null {
    const name = `${this.prefix}${key}`;
    const match = document.cookie.match(
      `(^|; )${name}=([^;]+)`
    ) as RegExpMatchArray | null;
    return match ? decodeURIComponent(match[1]) : null;
  }

  setItem(key: string, value: string): void {
    const name = `${this.prefix}${key}`;
    const expires = this.options.httpOnly
      ? ""
      : `expires=${new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString()}`;
    const sameSite = this.options.sameSite || "lax";
    document.cookie = `${name}=${encodeURIComponent(value)}; ${expires}; path=/; samesite=${sameSite}${
      this.options.secure ? "; secure" : ""
    }`;
  }

  removeItem(key: string): void {
    const name = `${this.prefix}${key}`;
    document.cookie = `${name}=; max-age=0; path=/; samesite=${this.options.sameSite || "lax"}`;
  }

  clear(): void {
    // Remove all prefixed cookies
    const matches = document.cookie.match(/[^=]+=([^;]+)/g) || [];
    matches.forEach((match: string) => {
      if ((match as string).startsWith(`${this.prefix}`)) {
        const m = match as unknown as RegExpMatchArray;
        this.removeItem(m[0]?.split("=")[0].replace(this.prefix, "") ?? "");
      }
    });
  }
}

export const storage: SecureStorage = typeof window !== "undefined"
  && !(document.cookie.match(/\bsecure_session\b/)) 
    ? new LocalStorageStorage()
    : new CookieStorage("secure_");