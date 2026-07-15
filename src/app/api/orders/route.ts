import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
// Use service role key server-side to bypass RLS
const supabaseServiceKey = process.env.SUPABASE_SECRET_KEY || "";

function getSupabase() {
  if (!supabaseUrl || !supabaseServiceKey) {
    return null;
  }
  return createClient(supabaseUrl, supabaseServiceKey);
}

function checkSupabase() {
  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json(
      { error: "Supabase is not configured. Check environment variables." },
      { status: 500 }
    );
  }
  return null;
}

export async function POST(request: Request) {
  try {
    const configError = checkSupabase();
    if (configError) return configError;

    const supabase = getSupabase()!;

    const body = await request.json();

    const {
      customer_name,
      customer_email,
      customer_phone,
      shipping_address,
      city,
      state,
      zip_code,
      country,
      items,
      subtotal,
      shipping,
      discount,
      total,
      notes,
    } = body;

    // Validation
    if (!customer_name || !customer_email || !shipping_address || !city || !state || !zip_code) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "Cart is empty" },
        { status: 400 }
      );
    }

    const { data, error } = await (supabase.from("orders") as any)
      .insert({
        customer_name,
        customer_email,
        customer_phone,
        shipping_address,
        city,
        state,
        zip_code,
        country: country || "US",
        items,
        subtotal,
        shipping,
        discount: discount || 0,
        total,
        notes: notes || "",
        status: "pending",
      })
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to save order. Check your Supabase connection." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, order: data }, { status: 201 });
  } catch (err) {
    console.error("Order API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const configError = checkSupabase();
    if (configError) return configError;

    const supabase = getSupabase()!;

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    let query = (supabase.from("orders") as any)
      .select("*")
      .order("created_at", { ascending: false });

    if (status && status !== "all") {
      query = query.eq("status", status);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase fetch error:", error);
      return NextResponse.json(
        { error: "Failed to fetch orders" },
        { status: 500 }
      );
    }

    return NextResponse.json({ orders: data || [] });
  } catch (err) {
    console.error("Orders API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const configError = checkSupabase();
    if (configError) return configError;

    const supabase = getSupabase()!;

    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "Missing id or status" },
        { status: 400 }
      );
    }

    const validStatuses = ["pending", "processing", "shipped", "delivered"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { error: "Invalid status" },
        { status: 400 }
      );
    }

    const { data, error } = await (supabase.from("orders") as any)
      .update({ status })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      console.error("Supabase update error:", error);
      return NextResponse.json(
        { error: "Failed to update order" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, order: data });
  } catch (err) {
    console.error("Order update error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
