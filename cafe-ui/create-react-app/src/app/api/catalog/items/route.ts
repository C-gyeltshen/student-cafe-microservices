import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Use localhost for local development
    // In production/Docker, you'd use the service name or appropriate URL
    const catalogServiceUrl =
      process.env.CATALOG_SERVICE_URL || "http://localhost:8080";

    const response = await fetch(`${catalogServiceUrl}/items`, {
      cache: "no-store", // Disable caching for fresh data
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch items: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching catalog items:", error);

    // Return mock data for development if backend is not running
    const mockData = [
      { id: "1", name: "Coffee", price: 2.5 },
      { id: "2", name: "Sandwich", price: 5 },
      { id: "3", name: "Muffin", price: 3.25 },
    ];

    return NextResponse.json(mockData);
  }
}
