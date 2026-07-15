import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      error: "Production authentication is not enabled. Connect Supabase Auth or another real auth provider before enabling login."
    },
    { status: 501 }
  );
}
