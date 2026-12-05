import { NextResponse } from "next/server";
import { checkEmail } from "@/lib/emailCheck";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let email = "";
  try {
    email = String((await req.json())?.email ?? "");
  } catch {
    /* fall through to the invalid-format answer */
  }
  return NextResponse.json(await checkEmail(email));
}
