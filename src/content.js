// Everything the site says about Parthiv lives here. Edit this file to update the portfolio.

export const CV_URL =
  "https://drive.google.com/file/d/1PvufVSCdGHwhe-4hgbWj0MxcbDtRXbw4/view?usp=sharing";

export const SOCIALS = [
  { name: "GitHub", url: "https://github.com/CodeWithParthiv" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/parthiv-majumdar-524046238" },
  { name: "Instagram", url: "https://www.instagram.com/parthivv.v_" },
];

// `id` is the page address: /project/<id>
export const PROJECTS = [
  {
    id: "visionvoice",
    kind: "Vision and speech",
    icon: "voice",
    title: "VisionVoice",
    summary:
      "Turns any photo into a short spoken description, fully offline, and fact-checks the text before it speaks.",
    description:
      "Small language models mention things that are not in the picture. For a blind or low-vision listener, a bench that does not exist is a real failure. VisionVoice compares every object in the text with an object detector, asks the model to rewrite what the detector did not see, and cuts any sentence that is still wrong.",
    points: [
      "On 500 COCO photos, descriptions naming a missing object fell from 18.1% to 6.7% (p < 0.001)",
      "Stories naming a missing object fell from 16.7% to 4.5%, and the effect held across three language models",
      "Speaks in 2.4 seconds on a laptop RTX 3050 using 3.9 GB of GPU memory, and also runs on CPU",
      "Captioning with GIT-base, detection with DETR, writing with Qwen2.5-1.5B, speech with MMS-VITS",
    ],
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "Streamlit"],
    demo: { label: "Open live demo", url: "https://huggingface.co/spaces/parthiv404/VisionVoice" },
    code: "https://github.com/CodeWithParthiv/VisionVoice",
    image: "https://raw.githubusercontent.com/CodeWithParthiv/VisionVoice/HEAD/demo/screenshots/02_describe_133343.png",
  },
  {
    id: "defect-predictor",
    kind: "Developer tool",
    icon: "bug",
    title: "Defect Predictor",
    summary:
      "Paste a GitHub link and it ranks the files most likely to contain bugs, then shows which metrics pushed each score up.",
    description:
      "Defect Predictor scores every function and class in a repository with two Random Forest models trained on the NASA MDP and PROMISE datasets. SHAP explains each score, ruff and bandit point to exact lines, and the Git history reveals hotspots: risky files that also change often.",
    points: [
      "ROC-AUC of 0.734 in cross-validation and 0.695 on projects the model has never seen",
      "Calibration cut the class-level error from 0.085 to 0.026, and is used only where it helped",
      "252 automated tests, 70 of them in a real browser, run on every push",
      "Uploaded code is checked for path tricks, parsed and never executed",
    ],
    stack: ["Python", "scikit-learn", "SHAP", "Flask", "Docker", "GitHub Actions"],
    demo: { label: "Open live demo", url: "https://defect-predictor-system-by-parthiv.streamlit.app/" },
    code: "https://github.com/CodeWithParthiv/Defect-Predictor-System",
    image: "https://raw.githubusercontent.com/CodeWithParthiv/Defect-Predictor-System/HEAD/docs/screenshots/report.png",
  },
];

export const TOOLS = [
  "Python", "PyTorch", "Hugging Face", "LangChain", "LangGraph", "RAG", "Vector databases", "LoRA fine-tuning",
  "TensorFlow", "FastAPI", "Docker", "AWS", "Google Cloud", "SQL", "MongoDB", "Power BI",
];

export const STATS = [
  { value: "5", label: "AI model evaluations" },
  { value: "2", label: "internships" },
  { value: "1", label: "research paper" },
  { value: "9.26", label: "M.Tech CGPA" },
];

export const SERVICES = [
  { id: "agents", name: "AI agents", line: "Busywork, handled.", text: "Agents that read a request, use your tools and finish the job, with a person in control." },
  { id: "evals", name: "Model evaluation", line: "The right model, proven.", text: "I compare AI models side by side and show you which one fits the job. Five evaluation projects completed." },
  { id: "rag", name: "LLM and RAG apps", line: "Answers from your documents.", text: "Assistants that search your own files and show where each answer came from." },
  { id: "vision", name: "Computer vision", line: "Software that sees.", text: "Image captioning, object detection and speech, including systems that run fully offline." },
  { id: "ship", name: "AI websites", line: "From model to live product.", text: "Fast websites with AI built in, deployed with FastAPI, Docker and the cloud." },
];

export const REASONS = [
  { title: "I measure before I claim", text: "VisionVoice was tested on 500 photos and three language models before I published a number." },
  { title: "I report what failed", text: "Defect Predictor shows its lower score on unseen projects, because that is the one you would get." },
  { title: "I finish the whole job", text: "Data, model, API, interface, tests and deployment. My latest tool runs 252 automated tests on every push." },
  { title: "I keep learning in public", text: "M.Tech in progress, a paper presented at ICDMIS 2026 and open-source code you can read today." },
];

export const FAQ = [
  { q: "Are you available for a full-time role?", a: "Yes, immediately. I am looking for AI Engineer, ML Engineer, GenAI or LLM Engineer and SDE roles." },
  { q: "Where can you work?", a: "Remote, anywhere in India, or abroad. I am based in Chennai." },
  { q: "Do you take freelance projects?", a: "Yes. I build AI-powered websites and AI agents for businesses and ship them to production." },
  { q: "Can AI run without sending my data to the cloud?", a: "Often, yes. VisionVoice runs its models on a laptop with no internet connection and no API keys. I can tell you early whether your case fits." },
  { q: "How do you stop an AI from making things up?", a: "I check its output against something trustworthy before anyone sees it. In VisionVoice that cut wrong descriptions from 18.1% to 6.7%." },
];

export const EXPERIENCE = [
  {
    role: "Freelance AI developer",
    place: "Self-employed",
    when: "Ongoing",
    text: "Build AI-powered websites and AI agents for businesses and ship them to production.",
  },
  {
    role: "Machine Learning Engineer Intern",
    place: "Euphoria GenX",
    when: "Jun to Aug 2025",
    text: "Built a heart disease prediction system from patient clinical data, from cleaning the dataset to a working predictor. The Random Forest classifier reached 86.8% accuracy.",
  },
  {
    role: "Data Analyst Intern",
    place: "Globsyn Business School, Kolkata",
    when: "Jun to Aug 2024",
    text: "Cleaned and joined raw sales data, then built interactive Power BI dashboards with DAX measures and presented the trends behind business decisions.",
  },
];

export const EDUCATION = [
  { course: "M.Tech, Computer Science and Engineering", school: "SRMIST, Kattankulathur, Chennai", when: "2026 to 2028", grade: "9.26", unit: "CGPA, semester 1" },
  { course: "B.Tech, Computer Science and Engineering", school: "Narula Institute of Technology", when: "2022 to 2026", grade: "8.37", unit: "CGPA" },
  { course: "Class 12", school: "Aditya Academy", when: "2020 to 2022", grade: "89%" },
  { course: "Class 10", school: "Calcutta Public School", grade: "86%" },
];

export const PAPER = {
  title: "Visual to Text: An AI-Based Image Captioning Approach",
  venue: "3rd International Conference on Data Mining and Information Security (ICDMIS 2026). Proceedings to be published by Springer Nature.",
};

// Only the certifications that support an AI engineering role
export const CERTIFICATIONS = [
  { name: "Getting Started with Artificial Intelligence", issuer: "IBM", year: "2024", url: "https://www.credly.com/badges/541047f0-0bcb-49e5-87d9-3ff7083b40a3" },
  { name: "Programming, Data Structures and Algorithms using Python", issuer: "NPTEL", year: "2024", url: "https://drive.google.com/file/d/1VwNzhhRHdMop0Oj-pgUb0UonUj1u43-g/view" },
  { name: "Object-Oriented Data Structures in C++", issuer: "University of Illinois", year: "2024", url: "https://www.coursera.org/account/accomplishments/records/YVPKKXSYZHMY" },
  { name: "MongoDB Industrial Training", issuer: "Narula Institute of Technology", year: "2025", url: "https://drive.google.com/file/d/1ZDdsk0Fi5_h6e4wpMqplBaKJ3cCykuov/view" },
];
