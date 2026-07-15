import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Production registration is not enabled. Connect Supabase Auth or another real auth provider before enabling signup."
    },
    { status: 501 }
  );
}
