import { NextRequest, NextResponse } from "next/server";
import { analyzeConversation } from "@/lib/mock-analysis";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, targetAudience, coreProblem, solution } = body;

    if (!content || !targetAudience || !coreProblem || !solution) {
      return NextResponse.json(
        { error: "Missing required fields: content, targetAudience, coreProblem, solution" },
        { status: 400 }
      );
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const result = analyzeConversation(
      content,
      targetAudience,
      coreProblem,
      solution
    );

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to analyze conversation" },
      { status: 500 }
    );
  }
}
