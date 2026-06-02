import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { LocalDB, User, Campaign, Volunteer, Donation, GeneratedDocument, NGOProfile } from "./server/db.js";
import { GoogleGenAI } from "@google/genai";

// Initialize express app
const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini API Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("MY_GEMINI_API_KEY")) {
      throw new Error("GEMINI_API_KEY is not configured in the Secrets panel of AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Local high-fidelity fallback generator to keep drafts functioning under all conditions (e.g. key missing/loading challenges)
function generateLocalFallback(type: string, inputs: any): string {
  if (type === 'proposal') {
    return `# EXECUTIVE GRANT PROPOSAL: ${inputs.projectName.toUpperCase()}

**Prepared By:** ${inputs.ngoName || 'NGOAI Global Partner'}
**Requested Funding Target:** ${inputs.fundingGoal || '₹5,00,000'}
**Proposal Generation Engine:** Local Strategic Synthesis Fallback
**Date of Submission:** ${new Date().toISOString().split('T')[0]}

---

## 1. Executive Summary
The governing board and deployment committees of **${inputs.ngoName || 'NGOAI Global Partner'}** are pleased to submit this strategic request for **${inputs.fundingGoal || '₹5,00,000'}** to directly support the initiative **${inputs.projectName || 'Social Development Program'}**. 

Our primary operational focus coordinates localized empowerment with data-driven service assets. By mobilizing regional technical assets and volunteer networks, we solve critical structural gaps while maintaining high transparency metrics. This proposal represents an actionable roadmap toward sustainable community growth.

## 2. Project Scope & Community Context
The core objective of **${inputs.projectName || 'Social Development Program'}** is directly aligned with localized resource expansion. 
> *"${inputs.projectDescription || 'No detailed background provided.'}"*

Through structured feasibility studies and regional workshops, we identified high-priority target zones where this funding will deploy maximum utility. Our strategic methodology integrates immediate capacity building with long-term ecological and humanitarian resilience.

## 3. Implementation Plan & Phases
To maintain strict governance, we have divided the rollout into three discrete quarters:
*   **Phase I (Weeks 1-12): Catalyst & Procurement**
    Sourcing specialized hardware, securing landing permits, and hosting initial stakeholder assemblies.
*   **Phase II (Weeks 13-24): Active Deployment**
    Constructing on-site utilities, launching public training programs, and tracking live telemetry markers.
*   **Phase III (Weeks 25-36): Handover & Impact Auditing**
    Concluding structural transfers, implementing feedback channels, and compiling verified independent reports.

## 4. Proposed Financial Allocations
The requested funding will be managed under rigorous audits:

| Expenditure Category | Allocation Target | Strategic Purpose |
| :--- | :--- | :--- |
| **Direct Logistics & Infrastructure** | 45% of total budget | Sourcing high-grade physical components and on-site assembly. |
| **Community Education & Training** | 25% of total budget | Empowering local operators and volunteers to manage resource systems. |
| **Operational Staffing & Oversight** | 20% of total budget | Professional engineering fees, safety inspectors, and security audits. |
| **Contingency Reserve** | 10% of total budget | Mitigating unforeseen climate, logistical, or supply-chain changes. |

## 5. Intended Social Metrics & Sustainability
By completing this programmatic pathway, we target the following milestone metrics:
1.  **Direct Beneficiaries:** Over 15,000 regional residents gained immediate day-to-day access.
2.  **Volunteer Multiplication:** 250+ community guides trained as long-term stewards.
3.  **Environmental Shielding:** Reduction of resource waste variables by up to 35% within the first year.

Thank you for your partnership. We invite your leadership to review this roadmap and empower **${inputs.ngoName || 'our organization'}** to deliver lasting community transformation.`;
  }

  if (type === 'campaign') {
    return `# DIGITAL ADVOCACY INITIATIVE: "${inputs.campaignTopic.toUpperCase()}"

**Advocated By:** ${inputs.ngoName || 'NGOAI Global'}
**Target Audience:** ${inputs.targetAudience || 'General Public'}
**Strategic Rollout Blueprint**

---

## 1. Tactical Message Guide
*   **Campaign Slogan:** *Empower Minds, Protect Futures: Let's Settle ${inputs.campaignTopic || 'this Cause'}!*
*   **Creative Focus:** To shift the community's emotional baseline from awareness to direct ownership.
*   **Central Narrative:** Designed specifically to interact with **${inputs.targetAudience || 'our audience'}** by translating global challenges into clear, localized actions.

## 2. Three-Stage Rollout Timeline
### Phase A: Organic Momentum (Weeks 1-2)
*   Deploy high-impact visual infographics detailing structural waste statistics.
*   Host live virtual panels with local guides to address immediate challenges.
*   Distribute modular advocacy kits tailored to schools, campuses, or community hubs.

### Phase B: Sourcing Breakthrough (Weeks 3-4)
*   Unlock digital donation tracks matching community contributions dollar-for-dollar.
*   Integrate interactive map trackers measuring regional contributions in real-time.
*   Organize regional taskforces for hands-on engagement.

### Phase C: Impact Scale & Legacy (Week 5+)
*   Publish open-access results showing metrics, donor listings, and final impact summaries.
*   Distribute digital completion certifications.
*   Establish monthly maintenance checklists.

## 3. Quantitative Key Performance Indicators (KPIs)
1.  **Engagement Focus:** Acquire 5,000 signed digital commitments or survey submissions across the focus group.
2.  **Action Frequency:** Complete at least 20 on-ground actions with localized assistance.
3.  **Core Funding:** Reach 100% of auxiliary donation targets supporting logistical workflows.

## 4. Viral Hashtags for Amplification
*   \`#${(inputs.campaignTopic || 'Cause').replace(/\s+/g, '')}\`
*   \`#NGOAIActive\`
*   \`#BetterFuture\`
*   \`#${(inputs.ngoName || 'NGOAI').replace(/\s+/g, '')}\`
*   \`#InspireAction2026\``;
  }

  if (type === 'social') {
    return `# AI SOCIAL MEDIA GENERATOR: ${inputs.platform.toUpperCase()} COPY

**Thematic Intent:** ${inputs.cause || 'Support global empowerment'}
**Partner Organization:** ${inputs.ngoName || 'NGOAI Global'}

---

## 🎨 Option A: The Professional & Analytical Angle
*Optimal for structural storytelling, corporate funding alignment, and networking visibility.*

### 📝 LinkedIn Layout Draft:
> 🌍 How can a single strategic project transform a community? Every day, the core team at **${inputs.ngoName || 'NGOAI Global'}** works on the frontline of positive transformation.
>
> We are thrilled to highlight our active focus: **${inputs.cause || 'Social Impact Actions'}**.
> 
> To match modern challenges, our operational model couples advanced community training with verified transparent tracking. Our goal is to convert systemic gaps into opportunities for real-world growth.
>
> 🚀 Interested in joining our regional advisory board, sponsoring a community hub, or allocating matching funds? Read our latest detailed roadmap and learn how we turn ideas into action.
> 
> Let's build a smarter, more equitable future together. 
> 
> ---
> **#PositiveChange #${(inputs.ngoName || 'NGOAI').replace(/\s+/g, '')} #SocialImpact #Sustainability #Innovation**

---

## 🌟 Option B: The High-Engagement & Emotional Angle
*Optimal for viral loops, social actions, and localized volunteer sourcing.*

### 📝 Post Draft:
> 📢 **Let's make a real difference, starting today!**
>
> At **${inputs.ngoName || 'NGOAI Global'}**, we believe action beats hesitation every single time. That’s why we’re putting our heart and soul into **${inputs.cause || 'empowering our communities'}**.
>
> 💡 *The truth is simple:* True change begins when individuals decide that progress is worth fighting for. Our localized community teams are ready to deploy—but we need your energy and voice to amplify this message!
>
> ❤️ **How you can take action right now:**
> 1. **Share this post** to raise awareness in your network.
> 2. **Sign up as a digital volunteer** to support local education.
> 3. **Contribute a small monthly donation** to keep resource programs active.
>
> Together, we are unstoppable. Let's make an impact today! ✨
>
> ---
> **#InspireAction #FrontlineChange #CommunityFirst #${(inputs.ngoName || 'NGOAI').replace(/\s+/g, '')} #ImpactEverywhere**`;
  }

  if (type === 'fundraise') {
    return `# OUTBOUND DONATION APPEAL COPY: HIGH-CONVERSION EMAIL

**Objective:** ${inputs.fundraisingObjective || 'Emergency community relief'}
**Sponsoring Organization:** ${inputs.ngoName || 'NGOAI Global'}

---

## 🎯 Email Subject Line Options:
1.  **[Urgent Appeal]** Will you join ${inputs.ngoName || 'NGOAI Global'} to solve this challenge?
2.  Your contribution makes immediate impact for: ${inputs.fundraisingObjective ? inputs.fundraisingObjective.slice(0, 40) : 'our communities'}...
3.  **Real hope, real solutions:** A transparent way to help today.

---

## ✉️ Email Body Layout:

**Dear Friend,**

At **${inputs.ngoName || 'NGOAI Global'}**, our frontline coordinators witness both the deep severity of local challenges and the incredible hope that rises when people unite to solve them. 

Right now, we face a critical milestone. We are launching an emergency campaign directly supporting:
> **${inputs.fundraisingObjective || 'Urgent regional empowerment campaigns'}**

This is not just a statistical challenge—it is about real people, real families, and immediate futures. With our direct-delivery model, we bypass administrative noise to convert every single dollar received into physical on-site assistance.

To make an impact, we have created dedicated structural allocation tiers. See how your contribution translates directly to localized change:

### 📦 Sourcing & Giving Allocation Tiers:
*   **A contribution of ₹2,000** – Sources complete personal safety kits and educational handouts for 3 community members.
*   **A contribution of ₹5,000** – Equips 1 localized guide with toolkits and standard tablets for active field training.
*   **A contribution of ₹20,000** – Fully sponsors a village water/clean energy kit and supports monthly maintenance audits.
*   **A contribution of ₹80,000** – Launches a regional training center and secures structural logistics for six months.

---

### 👉 [Click Here to Contribute Your Simulated Donation Securely]

---

*If you are unable to contribute financially, please consider forwarding this email to 3 friends or sharing our live dashboard. Every single gesture expands our field presence.*

Thank you for your deep care, your trust, and your unwavering belief in a better tomorrow.

**Warmest regards,**

**The Campaign Team**
*${inputs.ngoName || 'NGOAI Global'}*`;
  }

  return '# AI DOCUMENT GENERATOR\nNo specific content matched.';
}

// Highly robust text generator with exponential backoff retries and a model waterfall (to solve 503 errors and load spikes gracefully)
async function generateTextWithRetry(
  prompt: string,
  systemInstruction?: string,
  temperature?: number
): Promise<string> {
  const ai = getGeminiClient();
  const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest"];
  let lastError: any = null;

  for (const modelName of modelsToTry) {
    let delay = 1000; // start with 1 second delay
    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        console.log(`[AI Engine] Sourcing generation with ${modelName} - attempt ${attempt}/${maxAttempts}`);
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            systemInstruction,
            temperature,
          }
        });
        
        if (response.text) {
          console.log(`[AI Engine] Successfully generated text with ${modelName} on attempt ${attempt}`);
          return response.text;
        }
      } catch (error: any) {
        lastError = error;
        console.warn(`[AI Engine Warn] Error using ${modelName} on attempt ${attempt}:`, error?.message || error);
        
        // Wait before retrying (exponential backoff)
        if (attempt < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, delay));
          delay *= 2;
        }
      }
    }
  }

  throw lastError || new Error("Failed to generate content across multiple fallback configurations.");
}

// -------------------------------------------------------------
// Core System & Auth API Endpoints
// -------------------------------------------------------------

// Safety health check
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// User Registration
app.post("/api/auth/register", (req: Request, res: Response) => {
  const { email, password, name, ngoName } = req.body;
  if (!email || !password || !name) {
    return res.status(400).json({ error: "Missing required fields: email, password, name." });
  }

  const users = LocalDB.getUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(400).json({ error: "A user with this email already exists." });
  }

  const userId = `u_user_${Date.now()}`;
  const ngoId = ngoName ? `ngo_linked_${Date.now()}` : 'ngo1'; // default link
  const cleanNgoName = ngoName || 'NGOAI Global';

  // If a custom NGO was registered, add it to database
  if (ngoName) {
    LocalDB.saveNGO({
      id: ngoId,
      name: ngoName,
      description: `Newly registered organization focusing on empowering AI solutions.`,
      mission: 'Driving technological equity directly to localized services.',
      vision: 'Standardizing AI integration processes.',
      impactScore: 80
    });
  }

  const newUser: User = {
    id: userId,
    email: email.toLowerCase(),
    passwordHash: password, // Store in plain text for preview accessibility
    name,
    role: 'user',
    ngoId,
    ngoName: cleanNgoName
  };

  LocalDB.saveUser(newUser);

  // Return logged in user
  res.status(201).json({
    success: true,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      ngoId: newUser.ngoId,
      ngoName: newUser.ngoName
    }
  });
});

// User Login
app.post("/api/auth/login", (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  const users = LocalDB.getUsers();
  const matchedUser = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === password
  );

  if (!matchedUser) {
    return res.status(401).json({ error: "Invalid email or password." });
  }

  res.json({
    success: true,
    user: {
      id: matchedUser.id,
      email: matchedUser.email,
      name: matchedUser.name,
      role: matchedUser.role,
      ngoId: matchedUser.ngoId,
      ngoName: matchedUser.ngoName
    }
  });
});

// Get User Profile details
app.get("/api/auth/profile/:id", (req: Request, res: Response) => {
  const users = LocalDB.getUsers();
  const matchedUser = users.find((u) => u.id === req.params.id);
  if (!matchedUser) {
    return res.status(404).json({ error: "User not found." });
  }
  res.json({
    id: matchedUser.id,
    email: matchedUser.email,
    name: matchedUser.name,
    role: matchedUser.role,
    ngoId: matchedUser.ngoId,
    ngoName: matchedUser.ngoName
  });
});

// Update NGO Profile
app.post("/api/ngos/update", (req: Request, res: Response) => {
  const { id, name, description, mission, vision } = req.body;
  if (!id || !name) {
    return res.status(400).json({ error: "NGO Id and Name are required." });
  }
  const updatedNgos = LocalDB.saveNGO({
    id,
    name,
    description: description || '',
    mission: mission || '',
    vision: vision || '',
    impactScore: 85
  });
  res.json({ success: true, ngos: updatedNgos });
});

// Get all NGOs
app.get("/api/ngos", (req: Request, res: Response) => {
  res.json(LocalDB.getNGOs());
});


// -------------------------------------------------------------
// Transactional/Campaign APIs
// -------------------------------------------------------------

// Retrieve Campaigns
app.get("/api/campaigns", (req: Request, res: Response) => {
  res.json(LocalDB.getCampaigns());
});

// Save/Post Campaign
app.post("/api/campaigns", (req: Request, res: Response) => {
  const { title, description, objective, fundsGoal, status, ngoName } = req.body;
  if (!title || !fundsGoal) {
    return res.status(400).json({ error: "Title and Financial Target Goal are required fields." });
  }

  const campaignId = `c_${Date.now()}`;
  const newCampaign: Campaign = {
    id: campaignId,
    title,
    description: description || "No description provided.",
    objective: objective || "Social Aid",
    status: status || "active",
    fundsRaised: 0,
    fundsGoal: parseFloat(fundsGoal),
    dateCreated: new Date().toISOString().split("T")[0],
    ngoName: ngoName || "Education For All"
  };

  const currentCampaigns = LocalDB.saveCampaign(newCampaign);
  res.status(201).json({ success: true, campaigns: currentCampaigns });
});

// Retrieve Volunteers
app.get("/api/volunteers", (req: Request, res: Response) => {
  res.json(LocalDB.getVolunteers());
});

// Post Volunteer Application
app.post("/api/volunteers", (req: Request, res: Response) => {
  const { name, email, phone, role, ngoId } = req.body;
  if (!name || !email || !role) {
    return res.status(400).json({ error: "Volunteer name, email, and preferred role are required." });
  }

  const newVolunteer: Volunteer = {
    id: `v_${Date.now()}`,
    name,
    email,
    phone: phone || "Not provided",
    role,
    status: 'pending',
    dateApplied: new Date().toISOString().split("T")[0],
    ngoId: ngoId || 'ngo2'
  };

  const updatedVolunteers = LocalDB.saveVolunteer(newVolunteer);
  res.status(201).json({ success: true, volunteers: updatedVolunteers });
});

// Update Volunteer Status
app.post("/api/volunteers/status", (req: Request, res: Response) => {
  const { id, status } = req.body;
  if (!id || !status) {
    return res.status(400).json({ error: "Volunteer id and status are required." });
  }
  const volunteers = LocalDB.getVolunteers();
  const volIndex = volunteers.findIndex((v) => v.id === id);
  if (volIndex >= 0) {
    volunteers[volIndex].status = status;
    LocalDB.saveVolunteer(volunteers[volIndex]);
    return res.json({ success: true, volunteers });
  }
  return res.status(404).json({ error: "Volunteer application not found." });
});

// Retrieve Donations
app.get("/api/donations", (req: Request, res: Response) => {
  res.json(LocalDB.getDonations());
});

// Post Donation Simulated Action
app.post("/api/donations", (req: Request, res: Response) => {
  const { amount, donorName, donorEmail, campaignId, campaignName } = req.body;
  if (!amount || !donorName || !campaignId) {
    return res.status(400).json({ error: "Donation amount, donor name, and target campaign are required." });
  }

  const cleanAmount = parseFloat(amount);
  const newDonation: Donation = {
    id: `d_${Date.now()}`,
    amount: cleanAmount,
    donorName,
    donorEmail: donorEmail || "anonymous@ngoai.org",
    date: new Date().toISOString(),
    campaignId,
    campaignName: campaignName || "Literacy for All Kids 2026",
    status: 'completed'
  };

  // Record donation
  LocalDB.saveDonation(newDonation);

  // Update corresponding campaign raised balance automatically
  const campaigns = LocalDB.getCampaigns();
  const cIndex = campaigns.findIndex((c) => c.id === campaignId);
  if (cIndex >= 0) {
    campaigns[cIndex].fundsRaised += cleanAmount;
    LocalDB.saveCampaign(campaigns[cIndex]);
  }

  res.status(201).json({ success: true, donations: LocalDB.getDonations(), campaigns: LocalDB.getCampaigns() });
});

// Retrieve Archived AI Generated Documents
app.get("/api/documents", (req: Request, res: Response) => {
  res.json(LocalDB.getDocuments());
});


// -------------------------------------------------------------
// Contact Messages Endpoint
// -------------------------------------------------------------
app.post("/api/support", (req: Request, res: Response) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message content are required." });
  }
  const newMsg = {
    id: `s_${Date.now()}`,
    name,
    email,
    message,
    dateReceived: new Date().toISOString().split("T")[0],
    status: 'unread' as const
  };
  LocalDB.saveSupportMessage(newMsg);
  res.json({ success: true, message: "Thank you for contacting NGOAI! Your message has been received." });
});


// -------------------------------------------------------------
// Administrative Panel Proxies
// -------------------------------------------------------------
app.get("/api/admin/users", (req: Request, res: Response) => {
  res.json(LocalDB.getUsers());
});

app.post("/api/admin/users/save", (req: Request, res: Response) => {
  const user = req.body as User;
  LocalDB.saveUser(user);
  res.json({ success: true, users: LocalDB.getUsers() });
});

app.delete("/api/admin/users/:id", (req: Request, res: Response) => {
  LocalDB.deleteUser(req.params.id);
  res.json({ success: true, users: LocalDB.getUsers() });
});

app.get("/api/admin/support", (req: Request, res: Response) => {
  res.json(LocalDB.getSupportMessages());
});

app.post("/api/admin/support/resolve", (req: Request, res: Response) => {
  const { id } = req.body;
  LocalDB.updateSupportMessageStatus(id, 'replied');
  res.json({ success: true, messages: LocalDB.getSupportMessages() });
});


// -------------------------------------------------------------
// AI Generation Endpoints (Server-Side Proxying to @google/genai)
// -------------------------------------------------------------

// Tool 1: AI Proposal Generator
app.post("/api/ai/proposal", async (req: Request, res: Response) => {
  const { ngoName, projectName, fundingGoal, projectDescription } = req.body;
  if (!ngoName || !projectName || !fundingGoal || !projectDescription) {
    return res.status(400).json({ error: "All inputs (NGO Name, Project Name, Funding Goal, Project Description) are required." });
  }

  try {
    const systemPrompt = "You are a professional non-profit grant writing expert and consultant. Your goal is to draft highly compelling, structured, and strategic grant proposals.";
    const userPrompt = `Draft a comprehensive, detailed, and highly professional grant proposal. 
NGO Name: "${ngoName}"
Proposed Project Name: "${projectName}"
Target Funding Goal: "${fundingGoal}"
Project Overview & Description: "${projectDescription}"

Format your response in beautiful, polished Markdown (use clear headings, bullet points, budget breakdown table, concrete community metrics, and an implementation roadmap). Limit to roughly 500-700 words. Keep it realistic, inspiring, and aligned with standard donor models. Ensure there are no placeholder texts like "[Insert date]" or "[Name]". Invent suitable, professional values if needed.`;

    const markdownOutput = await generateTextWithRetry(userPrompt, systemPrompt, 0.7);

    // Archive generated proposal document in file database
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'proposal',
      title: `${projectName} Grant Proposal`,
      prompt: `NGO: ${ngoName}, Goal: ${fundingGoal}`,
      content: markdownOutput,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName
    };
    LocalDB.saveDocument(document);

    res.json({ success: true, output: markdownOutput, document });
  } catch (error: any) {
    console.warn("Gemini API Error in Proposal Writer - entering presentation fallback mode:", error);
    const fallbackMarkdown = generateLocalFallback('proposal', { ngoName, projectName, fundingGoal, projectDescription });
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'proposal',
      title: `${projectName} Grant Proposal (Draft Fallback)`,
      prompt: `NGO: ${ngoName}, Goal: ${fundingGoal}`,
      content: fallbackMarkdown,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName
    };
    LocalDB.saveDocument(document);
    res.json({ success: true, output: fallbackMarkdown, document, isFallback: true });
  }
});

// Tool 2: AI Campaign Planner
app.post("/api/ai/campaign", async (req: Request, res: Response) => {
  const { campaignTopic, targetAudience, ngoName } = req.body;
  if (!campaignTopic || !targetAudience) {
    return res.status(400).json({ error: "Campaign Topic and Target Audience are required." });
  }

  try {
    const systemPrompt = "You are a senior non-profit campaign strategist and digital marketing director.";
    const userPrompt = `Formulate a complete digital campaign plan designed for social impact.
Campaign Topic/Cause: "${campaignTopic}"
Target Audience: "${targetAudience}"
NGO Sponsor: "${ngoName || 'NGOAI Global'}"

Produce a complete launch strategy in detailed Markdown:
- **Campaign Title**: Create an inspiring, highly catchy campaign slogan or title.
- **Key Message & Narrative**: Define a compelling emotional angle.
- **Phase Roadmap**: Outline a 3-stage strategic rollout (Preparation, Launch Momentum, Impact Wrap-up).
- **Core KPIs**: Name 3 quantifiable metrics to evaluate campaign performance (e.g., website traffic, donations, digital signs).
- **Recommended Hashtags**: Provide 5 high-impact viral tags representing this cause.`;

    const markdownOutput = await generateTextWithRetry(userPrompt, systemPrompt, 0.8);

    // Archive generated document
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'campaign_plan',
      title: `${campaignTopic} Campaign Plan`,
      prompt: `Topic: ${campaignTopic}, Audience: ${targetAudience}`,
      content: markdownOutput,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName || "NGOAI Global"
    };
    LocalDB.saveDocument(document);

    res.json({ success: true, output: markdownOutput, document });
  } catch (error: any) {
    console.warn("Gemini API Error in Campaign Planner - entering presentation fallback mode:", error);
    const fallbackMarkdown = generateLocalFallback('campaign', { campaignTopic, targetAudience, ngoName });
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'campaign_plan',
      title: `${campaignTopic} Campaign Plan (Draft Fallback)`,
      prompt: `Topic: ${campaignTopic}, Audience: ${targetAudience}`,
      content: fallbackMarkdown,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName || "NGOAI Global"
    };
    LocalDB.saveDocument(document);
    res.json({ success: true, output: fallbackMarkdown, document, isFallback: true });
  }
});

// Tool 3: AI Social Media Post Architect
app.post("/api/ai/social", async (req: Request, res: Response) => {
  const { cause, platform, ngoName } = req.body;
  if (!cause || !platform) {
    return res.status(400).json({ error: "Cause/Topic and Destination Platform are required." });
  }

  try {
    const systemPrompt = "You are a professional social media manager specializing in public engagement and non-profit communications.";
    const userPrompt = `Formulate an optimized social media post for the following platform: "${platform}".
The visual or thematic cause of the post: "${cause}"
Sponsored by: "${ngoName || 'NGOAI Global'}"

Strict design rules based on platform:
- For Twitter/X: Keep it short, actionable, include a clear hook, emojis, call to action, and 2-3 trending hashtags. Include character counts.
- For LinkedIn: Keep it highly professional, narrative-driven, include paragraph separations, professional spacing, and call to collaboration.
- For Instagram: Highlight visual suggestions, provide an eye-catching header, spacing, emojis, and a block of 10 highly visible hashtags.
- For Facebook: Focus on community sharing, conversational engagement, and simple calls to sign-up.

Return the result in clear Markdown displaying 2 optional variants of the post (e.g., Variant A: Informative/Logic vs Variant B: Emotional/Engaging).`;

    const markdownOutput = await generateTextWithRetry(userPrompt, systemPrompt, 0.75);

    // Archive generated document
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'social_post',
      title: `${cause} - AI ${platform} Copy`,
      prompt: `Platform: ${platform}, Cause: ${cause}`,
      content: markdownOutput,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName || "NGOAI Global"
    };
    LocalDB.saveDocument(document);

    res.json({ success: true, output: markdownOutput, document });
  } catch (error: any) {
    console.warn("Gemini API Error in Social Media Generator - entering presentation fallback mode:", error);
    const fallbackMarkdown = generateLocalFallback('social', { cause, platform, ngoName });
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'social_post',
      title: `${cause} - AI ${platform} Copy (Draft Fallback)`,
      prompt: `Platform: ${platform}, Cause: ${cause}`,
      content: fallbackMarkdown,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName || "NGOAI Global"
    };
    LocalDB.saveDocument(document);
    res.json({ success: true, output: fallbackMarkdown, document, isFallback: true });
  }
});

// Tool 4: AI Fundraising Appeals
app.post("/api/ai/fundraise", async (req: Request, res: Response) => {
  const { fundraisingObjective, ngoName } = req.body;
  if (!fundraisingObjective) {
    return res.status(400).json({ error: "Fundraising Objective is required." });
  }

  try {
    const systemPrompt = "You are an expert fundraising copywriter and donor relations copy director.";
    const userPrompt = `Draft an extremely persuasive, heart-warming, and high-conversion donation appeal email.
Fundraising Goal/Objective: "${fundraisingObjective}"
NGO Team: "${ngoName || 'NGOAI Global'}"

Compose a complete email structure in Markdown:
- **Email Subject Block**: Give 3 distinct subject line candidates (with different triggers: curiosity, urgency, and result).
- **Salutation**: Suggest friendly custom personalization.
- **Hook**: A highly engaging opening paragraph explaining the immediate high stakes.
- **The Core Solution**: What the donation supports. Include an impactful bullet grid showing what specific amounts can unlock (e.g., "₹2,000 builds... ₹5,000 equips..."). All amounts should be in Indian Rupees (₹).
- **The Heroic CTA (Call to Action)**: An obvious button/link outline for rapid donation.
- **Closing**: Professional signature.`;

    const markdownOutput = await generateTextWithRetry(userPrompt, systemPrompt, 0.7);

    // Archive generated document
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'fundraising_appeal',
      title: `Donation Appeal: ${fundraisingObjective.slice(0, 30)}...`,
      prompt: `Objective: ${fundraisingObjective}`,
      content: markdownOutput,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName || "NGOAI Global"
    };
    LocalDB.saveDocument(document);

    res.json({ success: true, output: markdownOutput, document });
  } catch (error: any) {
    console.warn("Gemini API Error in Fundraising Writer - entering presentation fallback mode:", error);
    const fallbackMarkdown = generateLocalFallback('fundraise', { fundraisingObjective, ngoName });
    const document: GeneratedDocument = {
      id: `doc_${Date.now()}`,
      type: 'fundraising_appeal',
      title: `Donation Appeal: ${fundraisingObjective.slice(0, 30)}... (Draft Fallback)`,
      prompt: `Objective: ${fundraisingObjective}`,
      content: fallbackMarkdown,
      dateCreated: new Date().toISOString().split("T")[0],
      ngoName: ngoName || "NGOAI Global"
    };
    LocalDB.saveDocument(document);
    res.json({ success: true, output: fallbackMarkdown, document, isFallback: true });
  }
});


// -------------------------------------------------------------
// Development & Production Vite Static Serves
// -------------------------------------------------------------
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode with Vite HMR Server middlewares
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite Development Middleware integrated.");
  } else {
    // Production mode static build hosting
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files hosted from /dist directory.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NGOAI Backend Server active & running at http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("Fatal error during system bootstrapping:", err);
});
