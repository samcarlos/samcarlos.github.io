const mediumPosts = [
  {
    date: "2024-09-04",
    title: "Automating Dataset Labeling with LLMs for Supervised Topic Models",
    url: "https://medium.com/@samcarlos_14058/using-llms-to-automaticly-label-datasets-and-build-supervised-topic-models-41aee81f5b2b",
    topic: "Machine learning & statistics",
    description: "Uses a language model to generate labels for a supervised topic model."
  },
  {
    date: "2024-08-21",
    title: "Enhancing Diversity in RAG Document Retrieval Using Projection-Based Techniques",
    url: "https://medium.com/@samcarlos_14058/enhancing-diversity-in-rag-document-retrieval-using-projection-based-techniques-9fef5422e043",
    topic: "Machine learning & statistics",
    description: "Uses vector projections to reduce redundancy in retrieved documents."
  },
  {
    date: "2021-06-23",
    title: "How to Use Previous Model Deployments to Build (a Better) Causal Model",
    url: "https://medium.com/building-ibotta/how-to-use-previous-model-deployments-to-build-a-better-causal-model-b1b3ad1b8671",
    topic: "Causal inference & experimentation",
    description: "Uses experiments with treatment assignment rules to estimate treatment effects where the data has support."
  },
  {
    date: "2020-04-30",
    title: "MR-Uplift: Multiple Responses in Uplift Models",
    url: "https://medium.com/data-science/mr-uplift-multiple-responses-in-uplift-models-59a88de57e35",
    topic: "Causal inference & experimentation",
    description: "The TDS republication of the Building Ibotta introduction to the Python package."
  },
  {
    date: "2020-04-23",
    title: "The MR-Uplift Package",
    url: "https://medium.com/building-ibotta/the-mr-uplift-package-e9ac003ea493",
    topic: "Causal inference & experimentation",
    description: "Introduces an open source Python package that evaluates tradeoffs across treatments and outcomes."
  },
  {
    date: "2019-11-15",
    title: "Estimating and Visualizing Business Tradeoffs in Uplift Models",
    url: "https://medium.com/building-ibotta/estimating-and-visualizing-business-tradeoffs-in-uplift-models-80ff845a5698",
    topic: "Causal inference & experimentation",
    description: "Shows what treatments can accomplish as the goal changes from one outcome to another."
  },
  {
    date: "2019-08-06",
    title: "Maximizing the ERUPT Metric for Uplift Models",
    url: "https://medium.com/building-ibotta/maximizing-the-erupt-metric-for-uplift-models-f8d7e57bfdf2",
    topic: "Causal inference & experimentation",
    description: "Describes how to train an uplift model using an objective tailored to ERUPT."
  },
  {
    date: "2019-05-13",
    title: "ERUPT: Expected Response Under Proposed Treatments",
    url: "https://medium.com/building-ibotta/erupt-expected-response-under-proposed-treatments-ff7dd45c84b4",
    topic: "Causal inference & experimentation",
    description: "Introduces a metric for estimating the expected outcome of a proposed treatment assignment policy."
  },
  {
    date: "2018-10-16",
    title: "Multiple Responses in A/B Testing",
    url: "https://medium.com/building-ibotta/multiple-responses-in-a-b-testing-1f7db3346c66",
    topic: "Causal inference & experimentation",
    description: "Builds a Bayesian prior from past experiments to estimate treatment effects on several outcomes together."
  }
];

const linkedInPosts = [
  {
    date: "2026-11-05",
    title: "Patient-Context Models for Predicting Communication Effectiveness in Proactive Maternity Care",
    url: "https://www.linkedin.com/posts/sam-weiss-aa746b40_communication-effectiveness-activity-7524180835340537856-2pOM",
    topic: "Health & care delivery",
    description: "An AMIA poster on using LLM-derived communication strategies and causal forests to study patient engagement."
  },
  {
    date: "2026-05-21",
    title: "Contrastive Trajectory Distillation: A Novel Method for Optimizing Large Language Model Embeddings in Maternal Health Prediction",
    url: "https://www.linkedin.com/posts/sam-weiss-aa746b40_ispor-conference-poster-activity-7463360429893832704-HNne",
    topic: "Health & care delivery",
    description: "An ISPOR poster on using language model embeddings of diagnosis histories to predict maternal health risks."
  }
];

const posts = [
  ...window.BLOGGER_POSTS.map((post) => ({ ...post, source: "Blogger" })),
  ...mediumPosts.map((post) => ({ ...post, source: "Medium" })),
  ...linkedInPosts.map((post) => ({ ...post, source: "LinkedIn" })),
  {
    date: "2025-05",
    title: "Real-time Predictions of Maternity Episode Expenses Using Machine Learning",
    url: "#maternity-cost-prediction",
    source: "ISPOR",
    topic: "Health & care delivery",
    description: "Uses gradient-boosted trees to forecast remaining maternity costs at each gestational week."
  }
].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

const search = document.querySelector("#archive-search");
const topic = document.querySelector("#archive-topic");
const source = document.querySelector("#archive-source");
const count = document.querySelector("#archive-count");
const archive = document.querySelector("#writing-archive");

for (const name of [...new Set(posts.map((post) => post.topic))].sort()) {
  topic.add(new Option(name, name));
}

function searchable(text) {
  return text.toLowerCase().replace(/[’‘]/g, "'");
}

function createArchiveEntry(post) {
  const entry = document.createElement("li");
  entry.className = "archive-entry";

  const link = document.createElement("a");
  link.href = post.url;
  link.textContent = post.title;

  const description = document.createElement("p");
  description.textContent = post.description;

  const metadata = document.createElement("p");
  metadata.className = "archive-meta";
  const publication = post.source === "Blogger" ? "sweissblaug" : post.source;
  metadata.textContent = publication + " · " + post.topic;

  entry.append(link, description, metadata);
  return entry;
}

function renderArchive() {
  const terms = searchable(search.value).trim().split(/\s+/).filter(Boolean);
  const matching = posts.filter((post) => {
    if (topic.value && post.topic !== topic.value) return false;
    if (source.value && post.source !== source.value) return false;
    const contents = searchable([post.title, post.description, post.topic, post.source, post.date].join(" "));
    return terms.every((term) => contents.includes(term));
  });

  count.textContent = matching.length
    ? "Showing " + matching.length + " of " + posts.length + " entries"
    : "No entries match your search.";

  const years = new Map();
  for (const post of matching) {
    const year = post.date.slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year).push(post);
  }

  const result = document.createDocumentFragment();
  for (const [year, yearPosts] of years) {
    const section = document.createElement("section");
    section.className = "archive-year";
    const heading = document.createElement("h3");
    heading.textContent = year;
    const list = document.createElement("ul");
    for (const post of yearPosts) list.append(createArchiveEntry(post));
    section.append(heading, list);
    result.append(section);
  }
  archive.replaceChildren(result);
}

search.addEventListener("input", renderArchive);
topic.addEventListener("change", renderArchive);
source.addEventListener("change", renderArchive);
document.querySelector(".archive-controls").hidden = false;
renderArchive();
