import { NextRequest } from "next/server";
import { requirePermission } from "@/lib/auth-helpers";
import { PERM_MANAGE_DOCUMENTOS } from "@/lib/constants";
import { jsonOk, jsonError, errMessage } from "@/lib/utils";
import mammoth from "mammoth";

export async function POST(request: NextRequest) {
  const auth = await requirePermission(request, PERM_MANAGE_DOCUMENTOS);
  if (auth instanceof Response) return auth;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (!file) return jsonError("Arquivo não enviado.", 400);
    if (!file.name.toLowerCase().endsWith(".docx")) {
      return jsonError("Envie um arquivo .docx.", 400);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let html = "";
    try {
      const result = await mammoth.convertToHtml({ buffer });
      html = result.value || "";
    } catch {
      html = "";
    }
    if (!html.trim()) {
      return jsonError("Não foi possível extrair texto do DOCX.", 422);
    }

    return jsonOk({ html, nome: file.name });
  } catch (e) {
    return jsonError("Erro ao importar DOCX: " + errMessage(e), 500);
  }
}