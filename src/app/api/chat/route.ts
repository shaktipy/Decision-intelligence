import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    
    // In a real application, we would call the Google Cloud Vertex AI API here
    // e.g. using @google-cloud/vertexai
    
    // For the hackathon MVP, we will simulate an intelligent response
    // based on keywords to demonstrate the natural language capability.
    
    let reply = "I am analyzing the current datasets. Please stand by.";
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes("anomaly") || lowerMsg.includes("sector 4")) {
      reply = "The anomaly in Sector 4 is correlated with an unscheduled maintenance event at the primary substation. I recommend rerouting non-critical loads to Sector 5 to prevent a grid overload.";
    } else if (lowerMsg.includes("traffic") || lowerMsg.includes("congestion")) {
      reply = "Current traffic congestion is 12% lower than the weekly average. However, the Northern Corridor is experiencing slight delays due to roadwork. Adjusting the traffic signal phasing at 8th Avenue could improve flow by 15%.";
    } else if (lowerMsg.includes("air") || lowerMsg.includes("quality") || lowerMsg.includes("aqi")) {
      reply = "The Air Quality Index (AQI) is currently 42, which is Good. Our predictive model indicates a slight increase to 55 tomorrow evening due to expected atmospheric inversion patterns.";
    } else if (lowerMsg.includes("hello") || lowerMsg.includes("hi")) {
      reply = "Hello! How can I assist you with urban analytics today?";
    } else {
      reply = `Based on the latest data ingested from our connected sources, I have processed your query: "${message}". Overall metrics remain stable, but I recommend keeping an eye on the energy load trends for the next 24 hours.`;
    }
    
    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return NextResponse.json({ reply });
    
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}
