import {
  StoryAgentInput,
  StoryAgentOutput,
  ListingAgentInput,
  ListingAgentOutput,
  PricingAgentInput,
  PricingAgentOutput,
  BulkDealInput,
  BulkDealOutput,
  ConciergeQueryInput,
  ConciergeMatch,
  runStoryAgent,
  runListingAgent,
  runPricingAgent,
  runBulkDealAgent,
  runBuyerConcierge
} from "./agents";

async function postAgent<TInput, TOutput>(
  endpoint: string,
  payload: TInput,
  fallback: () => Promise<TOutput>
): Promise<TOutput> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) return fallback();
    const json = await res.json();
    if (json?.success && (json.data || json.results)) {
      return (json.data ?? json.results) as TOutput;
    }
    return fallback();
  } catch {
    return fallback();
  }
}

export const callStoryAgent = (input: StoryAgentInput) =>
  postAgent<StoryAgentInput, StoryAgentOutput>("/api/agents/story", input, () =>
    runStoryAgent(input)
  );

export const callListingAgent = (input: ListingAgentInput) =>
  postAgent<ListingAgentInput, ListingAgentOutput>("/api/agents/listing", input, () =>
    runListingAgent(input)
  );

export const callPricingAgent = (input: PricingAgentInput) =>
  postAgent<PricingAgentInput, PricingAgentOutput>("/api/agents/pricing", input, () =>
    runPricingAgent(input)
  );

export const callBulkDealAgent = (input: BulkDealInput) =>
  postAgent<BulkDealInput, BulkDealOutput>("/api/agents/bulk-deal", input, () =>
    runBulkDealAgent(input)
  );

export const callBuyerConcierge = (input: ConciergeQueryInput) =>
  postAgent<ConciergeQueryInput, ConciergeMatch[]>("/api/agents/concierge", input, () =>
    runBuyerConcierge(input)
  );

