export type ListingStatus =
  | "imported"
  | "contacting"
  | "confirmed"
  | "needs-attention"
  | "not-fitting"

export type MessageSender = "ai" | "agent" | "co-agent" | "system"

export interface AgentProfile {
  name: string
  ceaNumber: string
  verifiedPhone: string
  wabaNumber: string
  verificationStatus: "verified" | "pending"
}

export interface ViewingPlan {
  id: string
  title: string
  clientName: string
  clientWhatsapp?: string
  brief: string
}

export interface ViewingTour {
  id: string
  planId: string
  title: string
  targetDate: string
  timeWindow: string
  command: string
}

export interface CoAgent {
  name: string
  phone: string
  agency: string
}

export interface Listing {
  id: string
  title: string
  address: string
  area: string
  condo: string
  price: string
  beds: number
  baths: number
  sqft: number
  psf: string
  imageUrl: string
  status: ListingStatus
  statusLabel: string
  suggestedTime?: string
  unitNo: string
  coAgent: CoAgent
  googleMapsUrl: string
  propertyGuruUrl: string
  summary: string
  attentionReason?: string
}

export interface ConversationMessage {
  id: string
  listingId: string
  sender: MessageSender
  senderName: string
  body: string
  timestamp: string
}

export interface RouteStop {
  id: string
  listingId: string
  time: string
  title: string
  address: string
  area: string
  condo: string
  unitNo: string
  coAgentName: string
  coAgentPhone: string
  googleMapsUrl: string
  notes: string
}

export interface ClientRouteStop {
  id: string
  time: string
  title: string
  address: string
  area: string
  condo: string
  googleMapsUrl: string
}

export interface AgentRoute {
  id: string
  planId: string
  tourId: string
  title: string
  date: string
  stops: RouteStop[]
}

export interface ClientRoute {
  shareToken: string
  title: string
  date: string
  stops: ClientRouteStop[]
  privacyNotice: string
}

const mapsUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

const propertyGuruUrl = (slug: string) =>
  `https://www.propertyguru.com.sg/listing/${slug}`

export const mockAgent: AgentProfile = {
  name: "Dave Shen",
  ceaNumber: "R061234H",
  verifiedPhone: "+65 9123 4567",
  wabaNumber: "+65 8123 7788",
  verificationStatus: "verified",
}

export const mockPlan: ViewingPlan = {
  id: "plan-001",
  title: "Family A Buying Plan",
  clientName: "Family A",
  brief: "Upgrade to a family-friendly condo with strong commute access and weekend viewing availability.",
}

export const mockTours: ViewingTour[] = [
  {
    id: "tour-001",
    planId: mockPlan.id,
    title: "East Coast Viewing",
    targetDate: "Today",
    timeWindow: "10:00 AM - 4:30 PM",
    command: "Arrange today’s East Coast tour. Group same condo together and keep 20 minutes for driving between areas.",
  },
  {
    id: "tour-002",
    planId: mockPlan.id,
    title: "Orchard Condo Tour",
    targetDate: "Tomorrow",
    timeWindow: "2:00 PM - 5:30 PM",
    command: "Prepare an Orchard-focused tour for shortlisted central condos.",
  },
  {
    id: "tour-003",
    planId: mockPlan.id,
    title: "Sentosa Family Route",
    targetDate: "Fri",
    timeWindow: "9:30 AM - 1:00 PM",
    command: "Create a family-oriented Sentosa tour and keep travel buffers visible.",
  },
]

export const listings: Listing[] = [
  {
    id: "l-1",
    title: "Amber Park high floor sea-facing 2 bed",
    address: "16 Amber Gardens, Singapore",
    area: "East Coast",
    condo: "Amber Park",
    price: "$1.98M",
    beds: 2,
    baths: 2,
    sqft: 678,
    psf: "2,920",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    status: "confirmed",
    statusLabel: "Confirmed",
    suggestedTime: "10:15 AM",
    unitNo: "#18-06",
    coAgent: { name: "Melissa Tan", phone: "+65 9001 1822", agency: "PropNex" },
    googleMapsUrl: mapsUrl("16 Amber Gardens Singapore"),
    propertyGuruUrl: propertyGuruUrl("amber-park"),
    summary: "Owner prefers morning viewing. Lift lobby access confirmed.",
  },
  {
    id: "l-2",
    title: "Meyer Mansion renovated 3 bed near MRT",
    address: "79 Meyer Road, Singapore",
    area: "East Coast",
    condo: "Meyer Mansion",
    price: "$3.42M",
    beds: 3,
    baths: 3,
    sqft: 1141,
    psf: "2,997",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    status: "contacting",
    statusLabel: "Contacting",
    suggestedTime: "11:20 AM",
    unitNo: "#07-11",
    coAgent: { name: "Aaron Lim", phone: "+65 9888 7410", agency: "ERA" },
    googleMapsUrl: mapsUrl("79 Meyer Road Singapore"),
    propertyGuruUrl: propertyGuruUrl("meyer-mansion"),
    summary: "AI PA is negotiating a slot close to Amber Park to reduce travel time.",
  },
  {
    id: "l-3",
    title: "The Line @ Tanjong Rhu bright family unit",
    address: "6 Tanjong Rhu Road, Singapore",
    area: "Tanjong Rhu",
    condo: "The Line",
    price: "$2.76M",
    beds: 3,
    baths: 2,
    sqft: 1055,
    psf: "2,616",
    imageUrl:
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=80",
    status: "needs-attention",
    statusLabel: "Needs attention",
    suggestedTime: "12:35 PM",
    unitNo: "#12-03",
    coAgent: { name: "Nur Aisyah", phone: "+65 8771 3309", agency: "Huttons" },
    googleMapsUrl: mapsUrl("6 Tanjong Rhu Road Singapore"),
    propertyGuruUrl: propertyGuruUrl("the-line-tanjong-rhu"),
    summary: "Co-agent asked whether buyer can accept a tenant handover condition.",
    attentionReason: "AI PA needs your approval before agreeing to tenant handover terms.",
  },
  {
    id: "l-4",
    title: "Marina One Residences city-view 1 bed",
    address: "23 Marina Way, Singapore",
    area: "CBD",
    condo: "Marina One Residences",
    price: "$1.62M",
    beds: 1,
    baths: 1,
    sqft: 710,
    psf: "2,282",
    imageUrl:
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80",
    status: "confirmed",
    statusLabel: "Confirmed",
    suggestedTime: "2:10 PM",
    unitNo: "#29-15",
    coAgent: { name: "Ryan Koh", phone: "+65 9012 7712", agency: "OrangeTee" },
    googleMapsUrl: mapsUrl("23 Marina Way Singapore"),
    propertyGuruUrl: propertyGuruUrl("marina-one-residences"),
    summary: "Afternoon slot confirmed. Visitor parking details sent by co-agent.",
  },
  {
    id: "l-5",
    title: "Reflections at Keppel Bay waterfront 2 bed",
    address: "31 Keppel Bay View, Singapore",
    area: "Harbourfront",
    condo: "Reflections at Keppel Bay",
    price: "$2.28M",
    beds: 2,
    baths: 2,
    sqft: 926,
    psf: "2,462",
    imageUrl:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
    status: "not-fitting",
    statusLabel: "Not fitting this tour",
    suggestedTime: "Next run",
    unitNo: "#06-21",
    coAgent: { name: "Cheryl Ng", phone: "+65 9330 1181", agency: "SRI" },
    googleMapsUrl: mapsUrl("31 Keppel Bay View Singapore"),
    propertyGuruUrl: propertyGuruUrl("reflections-at-keppel-bay"),
    summary: "Only available after 6 PM, outside the requested viewing window.",
    attentionReason: "Move to another tour or ask buyer to extend after 6 PM.",
  },
  {
    id: "l-6",
    title: "Jervois Mansion quiet freehold 2 bed",
    address: "39 Jervois Road, Singapore",
    area: "River Valley",
    condo: "Jervois Mansion",
    price: "$2.54M",
    beds: 2,
    baths: 2,
    sqft: 764,
    psf: "3,325",
    imageUrl:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80",
    status: "imported",
    statusLabel: "Imported",
    suggestedTime: "Pending",
    unitNo: "#03-08",
    coAgent: { name: "Marcus Lee", phone: "+65 9666 8120", agency: "CBRE" },
    googleMapsUrl: mapsUrl("39 Jervois Road Singapore"),
    propertyGuruUrl: propertyGuruUrl("jervois-mansion"),
    summary: "PropertyGuru listing parsed. AI PA has not contacted the co-agent yet.",
  },
]

export const conversations: ConversationMessage[] = [
  {
    id: "m-1",
    listingId: "l-1",
    sender: "ai",
    senderName: "AI PA",
    body: "Hi Melissa, my buyer would like to view Amber Park this Saturday morning. Would 10:15 AM work?",
    timestamp: "09:12",
  },
  {
    id: "m-2",
    listingId: "l-1",
    sender: "co-agent",
    senderName: "Melissa Tan",
    body: "10:15 works. Please register at concierge and I will inform security.",
    timestamp: "09:20",
  },
  {
    id: "m-3",
    listingId: "l-3",
    sender: "co-agent",
    senderName: "Nur Aisyah",
    body: "The landlord can show at 12:30, but buyer must accept tenant handover in August. Can you confirm?",
    timestamp: "10:04",
  },
  {
    id: "m-4",
    listingId: "l-3",
    sender: "system",
    senderName: "Escalation",
    body: "AI PA paused before committing to tenant handover terms.",
    timestamp: "10:05",
  },
  {
    id: "m-5",
    listingId: "l-4",
    sender: "ai",
    senderName: "AI PA",
    body: "Thanks Ryan. I have placed Marina One at 2:10 PM after lunch and will share the visitor details with Dave.",
    timestamp: "10:28",
  },
]

export const agentRoute: AgentRoute = {
  id: "route-001",
  planId: mockPlan.id,
  tourId: mockTours[0].id,
  title: mockTours[0].title,
  date: mockTours[0].targetDate,
  stops: listings
    .filter((listing) => listing.status === "confirmed")
    .map((listing) => ({
      id: `stop-${listing.id}`,
      listingId: listing.id,
      time: listing.suggestedTime ?? "Pending",
      title: listing.title,
      address: listing.address,
      area: listing.area,
      condo: listing.condo,
      unitNo: listing.unitNo,
      coAgentName: listing.coAgent.name,
      coAgentPhone: listing.coAgent.phone,
      googleMapsUrl: listing.googleMapsUrl,
      notes: listing.summary,
    })),
}

export function groupListingsByArea(items: Listing[]) {
  return items.reduce<Record<string, Listing[]>>((groups, listing) => {
    groups[listing.area] = [...(groups[listing.area] ?? []), listing]
    return groups
  }, {})
}

export function toClientRoute(route: AgentRoute): ClientRoute {
  return {
    shareToken: "share_sat_east_42",
    title: route.title,
    date: route.date,
    privacyNotice:
      "This customer view hides co-agent names, phone numbers, unit numbers, WhatsApp conversations, negotiation details and internal notes.",
    stops: route.stops.map(({ id, time, title, address, area, condo, googleMapsUrl }) => ({
      id,
      time,
      title,
      address,
      area,
      condo,
      googleMapsUrl,
    })),
  }
}

export const apiContracts = [
  {
    area: "Auth / verification",
    endpoints: ["POST /auth/cea/lookup", "POST /auth/otp/send", "POST /auth/otp/verify", "GET /auth/session"],
  },
  {
    area: "WABA binding",
    endpoints: ["GET /agent/waba", "POST /agent/waba", "POST /agent/waba/verify"],
  },
  {
    area: "Plans / tours / listings",
    endpoints: ["GET /plans", "POST /plans", "GET /plans/:planId", "GET /plans/:planId/tours", "POST /plans/:planId/tours", "GET /tours/:tourId/listings"],
  },
  {
    area: "AI scheduling",
    endpoints: ["POST /tours/:tourId/scheduling-runs", "GET /scheduling-runs/:runId", "POST /attention-items/:itemId/resolve"],
  },
  {
    area: "Conversations realtime",
    endpoints: ["GET /tours/:tourId/conversations", "GET /conversations/:conversationId/messages", "POST /conversations/:conversationId/messages", "WS/SSE /realtime/conversations"],
  },
  {
    area: "Route sharing",
    endpoints: ["POST /tours/:tourId/routes/generate", "GET /routes/:routeId", "POST /routes/:routeId/share", "GET /share/routes/:shareToken"],
  },
]