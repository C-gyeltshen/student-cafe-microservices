import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    // Use localhost for local development
    // In production/Docker, you'd use the service name or appropriate URL
    const orderServiceUrl =
      process.env.ORDER_SERVICE_URL || "http://localhost:8081";

    const body = await request.json();

    const response = await fetch(`${orderServiceUrl}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error(`Failed to place order: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error placing order:", error);

    // Return a mock success response for development
    const mockResponse = {
      id: `mock-${Date.now()}`,
      item_ids: [],
      status: "pending",
    };

    return NextResponse.json(mockResponse, { status: 200 });
  }
}
