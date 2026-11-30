import { storage, LocalStorageStorage, CookieStorage } from "@/lib/secure-storage";

describe("secure-storage", () => {
  describe("storage instance", () => {
    it("should be defined", () => {
      expect(storage).toBeDefined();
    });

    it("should have required methods", () => {
      expect(storage.getItem).toBeDefined();
      expect(storage.setItem).toBeDefined();
      expect(storage.removeItem).toBeDefined();
      expect(storage.clear).toBeDefined();
    });
  });

  describe("LocalStorageStorage", () => {
    let localStorageMock: { [key: string]: string };

    beforeEach(() => {
      localStorageMock = {};
      Object.defineProperty(window, "localStorage", {
        value: {
          getItem: (key: string) => localStorageMock[key] || null,
          setItem: (key: string, value: string) => { localStorageMock[key] = value; },
          removeItem: (key: string) => { delete localStorageMock[key]; },
          clear: () => { Object.keys(localStorageMock).forEach(key => delete localStorageMock[key]); },
        },
        writable: true,
      });
    });

    it("should get item from localStorage", () => {
      (storage as LocalStorageStorage).setItem("test", "value");
      expect((storage as LocalStorageStorage).getItem("test")).toBe("value");
    });

    it("should remove item from localStorage", () => {
      (storage as LocalStorageStorage).setItem("test", "value");
      (storage as LocalStorageStorage).removeItem("test");
      expect((storage as LocalStorageStorage).getItem("test")).toBeNull();
    });

    it("should clear localStorage", () => {
      (storage as LocalStorageStorage).setItem("test1", "value1");
      (storage as LocalStorageStorage).setItem("test2", "value2");
      (storage as LocalStorageStorage).clear();
      expect(Object.keys(localStorageMock).length).toBe(0);
    });
  });

  describe("CookieStorage", () => {
    beforeEach(() => {
      // Save and override document.cookie
      const existing = document.cookie;
      document.cookie = "";
      Object.defineProperty(document, "cookie", {
        value: "",
        writable: true,
      });
      afterEach(() => {
        document.cookie = existing;
      });
    });

    it("should set a cookie", () => {
      const storageInstance = new CookieStorage("test_");
      storageInstance.setItem("minha_chave", "valor_teste");
      expect(document.cookie).toContain("test_minha_chave=valor_teste");
    });

    it("should get a cookie", () => {
      document.cookie = "test_minha_chave=valor_teste; path=/";
      const storageInstance = new CookieStorage("test_");
      expect(storageInstance.getItem("minha_chave")).toBe("valor_teste");
    });

    it("should remove a cookie", () => {
      document.cookie = "test_minha_chave=valor_teste; path=/";
      const storageInstance = new CookieStorage("test_");
      storageInstance.removeItem("minha_chave");
      expect(document.cookie).not.toContain("test_minha_chave");
    });

    it("should clear all prefixed cookies", () => {
      document.cookie = "test_minha_chave=valor_teste; outro_chave=outro_valor; path=/";
      const storageInstance = new CookieStorage("test_");
      storageInstance.clear();
      expect(document.cookie).not.toContain("test_minha_chave");
      expect(document.cookie).not.toContain("outro_chave");
    });
  });
});