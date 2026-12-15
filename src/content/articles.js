// Articles for the Writing section.
//
// To publish a new article: add one entry to this array (newest first) with
// a unique slug, then commit. It automatically appears on /writing and gets
// its own page at /writing/<slug>. No other wiring needed.
//
// Body format: `sections` is a list of { heading, paragraphs } — heading is
// optional for the opening section. Paragraphs are plain text.

const articles = [
  {
    slug: "context-separated-rag-mcp",
    title: "One context, every chatbot: building a context-separated RAG system with MCP",
    description:
      "I kept re-explaining the same context to different AI chatbots. So I built a session-based RAG service that any chatbot can query over MCP — with strict isolation between contexts.",
    date: "December 2026",
    tags: ["RAG", "MCP", "FastAPI", "Qdrant"],
    readingTime: "4 min read",
    sections: [
      {
        paragraphs: [
          "I use more than one AI chatbot day to day, and I kept hitting the same friction: every tool needed the same background context, and I was the one re-providing it — pasting the same documents, re-explaining the same project, in every new conversation. The context lived in my head and in scattered uploads instead of in one place I controlled.",
          "So I built a small cloud-hosted service that holds context once and serves it to whichever chatbot I'm using. Files are organized into session-based context tabs — think of each tab as an isolated knowledge base for one project or topic — and any AI client can query the relevant tab through the Model Context Protocol (MCP). The chatbot asks; the service retrieves; the context never has to be re-uploaded.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "The backend is Python with FastAPI. When I add files to a context tab, they go through a chunking pipeline — parent/child chunking, where small child chunks are embedded for precise matching while their larger parent chunks are what actually get returned, so the model gets enough surrounding text to answer well. Embeddings and vectors live in Qdrant, with Cohere in the retrieval path.",
          "Retrieval is hybrid: dense vector search plus keyword matching, merged with Reciprocal Rank Fusion. That combination mattered more than I expected. Pure vector search is great at meaning but can miss exact terms — an error code, a function name, a config key. Hybrid search catches both, and RRF gives a principled way to merge the two rankings without hand-tuning weights.",
          "The MCP server is the front door. It exposes tools that let a connected chatbot list my context tabs and query a specific one, and it routes each query to the right session namespace. From the chatbot's side it feels like the context was always there; from my side, there is exactly one copy to maintain.",
        ],
      },
      {
        heading: "Isolation was the hard requirement",
        paragraphs: [
          "The feature I cared about most was tenant isolation: a query against one context tab must never leak chunks from another. That sounds obvious, but in a multi-tenant RAG system it's the difference between a useful tool and a liability — especially once contexts include work material sitting next to personal projects.",
          "I enforced isolation at the data layer rather than trusting the query layer: every chunk is namespaced by session, and retrieval filters on that namespace before ranking, not after. Filtering after ranking is a subtle bug farm — it can return empty or skewed results and, worse, it means cross-context content participated in scoring. In my testing the system held about 80% session relevance with strict tenant isolation, which told me the boundaries were holding without starving retrieval.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Three lessons stuck. First, chunking strategy shapes answer quality more than model choice does — parent/child chunking fixed more bad answers than any prompt tweak. Second, hybrid search is not optional for technical content; exact-match terms carry too much signal. Third, designing the isolation boundary first, before the retrieval features, made everything else simpler. Retrofitting tenancy onto a single-tenant RAG pipeline would have meant rewriting the storage layer.",
          "Mostly, though, this project changed how I think about AI tooling. The bottleneck in my workflow wasn't model quality — it was context logistics. Building the plumbing that puts the right context in front of any model, safely, turned out to be the highest-leverage thing I could build for myself.",
        ],
      },
    ],
  },
  {
    slug: "payment-tokenization-iframe",
    title: "One payment iframe, five-plus apps: lessons from tokenizing payments at DISH",
    description:
      "I owned the frontend of a payment-tokenization iframe that became the primary payment path across 5+ customer-facing apps at 99.9% uptime. Here's what that taught me about building shared, high-stakes UI.",
    date: "December 2026",
    tags: ["Payments", "React", "Frontend Architecture"],
    readingTime: "4 min read",
    sections: [
      {
        paragraphs: [
          "At DISH Technologies, I owned all of the frontend work for a unified payment-tokenization iframe — a team build that became the primary payment path across more than five customer-facing apps, handling nearly all customer payments. It runs at 99.9% uptime and cut our annual PCI audit costs by roughly $300K, because card data is tokenized inside the iframe and never touches our own pages.",
          "Owning the frontend of something like that is a different job from building a feature in one app. Every decision is multiplied by every surface that embeds you, and the failure mode isn't a broken page — it's customers unable to pay.",
        ],
      },
      {
        heading: "Why an iframe, and why it's harder than it looks",
        paragraphs: [
          "The iframe boundary is the whole point: sensitive payment fields live in an isolated document served by the tokenization provider (Basis Theory), so our applications handle tokens, not card numbers. That isolation is what shrinks PCI scope and audit cost. But the same boundary that protects you also constrains you — the parent page and the iframe can only communicate through postMessage, styling across the boundary is limited, and every interaction has to be designed as an explicit message contract.",
          "So a large part of my work was designing that contract: how the iframe is generated and mounted, how the payment-gateway flow walks a customer through entering payment values, how validation state and errors surface back to the host app, and how the API calls that complete the payment are sequenced. When five-plus apps depend on that contract, changing it casually isn't an option. Versioning and backward compatibility stop being abstract concerns very quickly.",
        ],
      },
      {
        heading: "Designing for the worst day, not the demo",
        paragraphs: [
          "Payments traffic doesn't forgive. The design questions that mattered most were unglamorous: What does the customer see if the iframe fails to load? If a tokenization call times out mid-flow, can they retry without double-charging or losing everything they typed? How do we know — quickly — whether a drop in completed payments is our bug, a host app's bug, or the provider's?",
          "That pushed me toward defensive defaults: clear loading and error states inside the flow, idempotent handling around submission, and instrumentation that lets us attribute failures to a layer. Holding 99.9% uptime on the primary payment path is mostly the accumulation of those small decisions, made before they were needed.",
        ],
      },
      {
        heading: "What I'd tell another frontend engineer",
        paragraphs: [
          "First, treat the interface between systems as the product. The visible UI was the easy part; the message contract, error taxonomy, and integration ergonomics for the teams embedding the iframe were where the leverage was. Second, shared infrastructure needs a support mindset — when another team's release is blocked on your component, their deadline is your deadline. Third, quantify your impact in the business's units. \"We refactored payments\" means little; \"99.9% uptime across 5+ apps and ~$300K a year in audit costs removed\" is a sentence a leadership team can act on.",
          "This project is also a big part of why I'm expanding into applied AI. The pattern — a well-defined interface, strict isolation boundaries, careful failure handling — is exactly what production AI systems need too. The technology changes; the engineering discipline doesn't.",
        ],
      },
    ],
  },
  {
    slug: "langgraph-resume-pipeline",
    title: "I built a LangGraph pipeline that rewrites my resume for every job description",
    description:
      "An iterative multi-agent pipeline that matches my experience against a job description, scores the fit, and rewrites targeted sections — with a RAG layer keeping every claim grounded in my real history.",
    date: "December 2026",
    tags: ["LangGraph", "Agents", "Python", "RAG"],
    readingTime: "4 min read",
    sections: [
      {
        paragraphs: [
          "Tailoring a resume to each job description is tedious, repetitive, and — done by hand at volume — inconsistent. It's also a perfect shape for an agent pipeline: a sequence of distinct steps (parse, match, score, rewrite, verify) where each step's output feeds the next and quality improves with iteration. So I built one: a LangGraph multi-agent suite that takes a job description and produces a targeted, scored revision of my resume.",
        ],
      },
      {
        heading: "Why a graph, not a single prompt",
        paragraphs: [
          "A single \"rewrite my resume for this job\" prompt produces fluent text and quiet fabrications. Splitting the work into agents with separate responsibilities fixed both problems. One agent parses the job description into requirements. Another matches those requirements against my experience. A scoring step rates coverage — which requirements are evidenced, which are weak, which are missing. Only then does a rewriting agent touch the text, and it works from the match results, not from vibes.",
          "LangGraph's state machine model fit this naturally. The pipeline is a graph with a loop: rewrite, re-score, and if coverage hasn't improved enough, iterate again with the gaps called out explicitly. Each node has a narrow job and a typed slice of shared state, which made the system debuggable in a way a mega-prompt never is. When an output looked wrong, I could see exactly which agent produced it.",
        ],
      },
      {
        heading: "Grounding: the RAG layer underneath",
        paragraphs: [
          "The rule I set for the system was absolute: it may rephrase and reprioritize my experience, but it may never invent it. That meant the rewriting agent needed retrieval, not memory. My work history lives in a PostgreSQL-backed store, and a low-latency RAG layer with sentence-aware chunking retrieves the relevant experience for each requirement — embedding builds in about half a second, queries returning in roughly 185ms.",
          "Grounded generation changed the character of the output. Instead of generic claims, bullets cite the actual systems I built and the numbers attached to them, reordered and reworded toward what the role asks for. The scoring agent then verifies the rewrite against the same retrieved evidence, which closes the loop on hallucination: a claim that can't be traced back to my history doesn't survive the iteration.",
        ],
      },
      {
        heading: "What building it taught me",
        paragraphs: [
          "The biggest lesson was that agent systems are mostly state management and evaluation, with LLM calls in between. The prompts were the smallest part of the work; defining the state schema, the scoring rubric, and the loop's exit conditions was the real engineering. The second lesson: iteration needs a metric. \"Rewrite until it feels better\" loops forever or stops early — a coverage score gave the graph an objective reason to continue or finish.",
          "I use the suite in my own job search, and it's become my reference example for how I think about applied AI: decompose the workflow, ground every generation in retrieved facts, score the output, and iterate against the score. That pattern generalizes far beyond resumes.",
        ],
      },
    ],
  },
];

export default articles;

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug);
}
