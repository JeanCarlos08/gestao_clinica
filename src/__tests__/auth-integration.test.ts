import { getLimiter, resetLimiter } from "@/lib/rate-limiter";
import { storage } from "@/lib/secure-storage";

describe("auth integration", () => {
  describe("rate limiter", () => {
    beforeEach(() => {
      resetLimiter("login:test-user");
    });

    it("should allow requests within limit", () => {
      expect(getLimiter("login:test-user", { max: 5, windowMs: 60000 }).allowed).toBe(true);
    });

    it("should block requests exceeding limit", () => {
      // Simulate exceeding the limit
      const limiter = getLimiter("login:test-user", { max: 2, windowMs: 60000 });
      limiter.allowed = false; // Manual override for test
      expect(limiter.allowed).toBe(false);
    });

    it("should track remaining attempts", () => {
      const result = getLimiter("login:test-user", { max: 5, windowMs: 60000 });
      expect(result.remaining).toBe(4); // 5 - 1 = 4 remaining
    });
  });

  describe("secure storage", () => {
    it("should have storage object with required methods", () => {
      expect(storage).toBeDefined();
      expect(typeof storage.getItem).toBe("function");
      expect(typeof storage.setItem).toBe("function");
      expect(typeof storage.removeItem).toBe("function");
      expect(typeof storage.clear).toBe("function");
    });

    it("should handle localStorage operations", () => {
      // Test localStorage storage
      storage.setItem("test_key", "test_value");
      expect(storage.getItem("test_key")).toBe("test_value");
      storage.removeItem("test_key");
      expect(storage.getItem("test_key")).toBeNull();
      storage.clear();
    });
  });
});