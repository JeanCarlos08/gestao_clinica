import { slugName, extractGoogleDocId, buildGoogleDocEmbedUrl, buildGoogleDocViewUrl, formatDateBr, jsonOk, jsonError, errMessage } from "@/lib/utils";

describe("slugName", () => {
  it("should convert a name to a URL-friendly slug", () => {
    expect(slugName("João Silva")).toBe("joao_silva");
    expect(slugName("Maria")).toBe("maria");
    expect(slugName("")).toBe("");
    expect(slugName("test-name_123")).toBe("test_name_123");
  });
});

describe("extractGoogleDocId", () => {
  it("should extract doc ID from a Google Docs URL", () => {
    expect(extractGoogleDocId("https://docs.google.com/document/d/ABC123/edit")).toBe("ABC123");
    expect(extractGoogleDocId("https://docs.google.com/uc?id=ABC123")).toBe("ABC123");
    expect(extractGoogleDocId("ABC123")).toBe("ABC123");
    expect(extractGoogleDocId("")).toBeNull();
    expect(extractGoogleDocId(null)).toBeNull();
  });
});

describe("buildGoogleDocEmbedUrl", () => {
  it("should build a Google Docs embed URL", () => {
    expect(buildGoogleDocEmbedUrl("ABC123")).toBe("https://docs.google.com/document/d/ABC123/edit?usp=sharing");
  });
});

describe("buildGoogleDocViewUrl", () => {
  it("should build a Google Docs view URL", () => {
    expect(buildGoogleDocViewUrl("ABC123")).toBe("https://docs.google.com/document/d/ABC123/view");
  });
});

describe("formatDateBr", () => {
  it("should format a date string", () => {
    expect(formatDateBr("2024-01-15")).toBe("15/01/2024");
    expect(formatDateBr("")).toBe("");
    expect(formatDateBr(null)).toBe("");
  });
});

describe("jsonOk", () => {
  it("should create a OK JSON response", () => {
    const response = jsonOk({ message: "ok" });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
  });
});

describe("jsonError", () => {
  it("should create an ERROR JSON response", () => {
    const response = jsonError("Not found", 404);
    expect(response.status).toBe(404);
    const body = JSON.parse(response.body);
    expect(body.detail).toBe("Not found");
  });
});

describe("errMessage", () => {
  it("should extract error message from Error", () => {
    expect(errMessage(new Error("test error"))).toBe("test error");
  });

  it("should return string as-is", () => {
    expect(errMessage("direct string")).toBe("direct string");
  });

  it("should stringify unknown object", () => {
    expect(errMessage({ code: 500 })).toBe('{"code":500}');
  });

  it("should convert value to string", () => {
    expect(errMessage(123)).toBe("123");
  });
});