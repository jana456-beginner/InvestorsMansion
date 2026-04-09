import React from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2 } from 'lucide-react';

interface AIAdvisorProps {
  userProfile: any;
  allocation: any;
}

export default function AIAdvisor({ userProfile, allocation }: AIAdvisorProps) {
  const [advice, setAdvice] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const generateAdvice = async () => {
    setLoading(true);
    try {
      let aiAdvice = "";
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const prompt = `
            As a professional quantitative investment advisor, provide a very short and sweet personalized investment recommendation for the following user:
            
            User Profile:
            - Age: ${userProfile.age}
            - Investment Amount: ₹${userProfile.amount}
            - Risk Tolerance: ${userProfile.tolerance}
            - Horizon: ${userProfile.horizon} years
            
            Recommended Allocation:
            ${JSON.stringify(allocation, null, 2)}
            
            Please provide a highly concise summary (maximum 2-3 short sentences). Briefly highlight why this allocation fits them and give one actionable next step. Exclude long lists and detailed financial jargon. Keep the tone encouraging, warm, and highly punchy.
          `;
          const ai = new GoogleGenAI({ apiKey });
          const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
          });
          aiAdvice = response.text || "Unable to generate advice at this time.";
        } catch (err) {
          console.warn("AI generation failed, falling back to simulation:", err);
        }
      }

      if (!aiAdvice) {
        await new Promise(resolve => setTimeout(resolve, 2500)); // Simulate thinking
        aiAdvice = `**Simulated AI Insights Framework:**\n\nBased on your profile as a ${userProfile.age}-year-old navigating a ${userProfile.horizon}-year horizon with a **${userProfile.tolerance}** risk tolerance, we've identified key strategies for your ₹${userProfile.amount.toLocaleString()} base.\n\n### Strategic Alignment:\nYour risk parameters naturally align with a dynamic equity core to drive aggregate growth, while retaining tactical liquidity to weather transient volatility.\n\n### Actionable Steps:\n1. Execute a disciplined Rupee-Cost-Averaging (RCA) strategy to mitigate timing risks.\n2. Rebalance your holdings quarterly if asset class drifts exceed 5% limits.\n3. Explore tax-advantaged scaling as you approach the final third of your horizon.\n\n*(Note: This is a simulated fallback response. Please add a valid GEMINI_API_KEY to your .env file to unlock live, context-aware AI advisement).*`;
      }

      setAdvice(aiAdvice);
    } catch (error) {
      console.error("Critical AI Error:", error);
      setAdvice("Error generating AI advice. Please check your system configuration.");
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    if (userProfile && allocation) {
      generateAdvice();
    }
  }, [userProfile, allocation]);

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-slate-900">AI Investment Advisor</h3>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-slate-500 animate-pulse">Analyzing market data and your profile...</p>
        </div>
      ) : advice ? (
        <div className="prose prose-slate max-w-none">
          <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
            {advice}
          </div>
        </div>
      ) : (
        <p className="text-slate-500 italic text-center py-8">
          Submit your profile to receive personalized AI insights.
        </p>
      )}
    </div>
  );
}
