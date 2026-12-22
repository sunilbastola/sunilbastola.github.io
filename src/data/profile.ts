/**
 * Every fact shown on the site lives here, so the home, projects and resume
 * pages can't drift apart. Keep it in step with the CV and LinkedIn.
 */

export const profile = {
  name: 'Sunil Bastola',
  role: 'Applied AI Engineer',
  tagline: 'Applied AI engineer focused on trustworthy AI',
  description:
    'Sunil Bastola is an applied AI engineer in Sydney focused on trustworthy AI, with experience in deepfake detection, language model evaluation and AI safety.',
  location: 'Sydney, NSW',
  email: 'sunilbastola15@gmail.com',
  github: 'https://github.com/sunilbastola',
  linkedin: 'https://www.linkedin.com/in/sunilbastola',
  workRights: 'Full working rights in Australia',
  summary:
    'Applied AI engineer focused on trustworthy AI, with experience in deepfake and fraud detection, language model evaluation and AI safety. Has reproduced and evaluated deep learning systems in PyTorch and on AWS SageMaker through an internship, a competitive fellowship and a research engineering role.',
};

export interface Role {
  title: string;
  org: string;
  url?: string;
  dates: string;
  location?: string;
  /** One line for the home page. */
  short?: string;
  points: string[];
}

export const aiExperience: Role[] = [
  {
    title: 'AI/ML Research Engineer',
    org: 'Gigascale Laboratories',
    dates: 'Jun 2026 – Jul 2026',
    location: 'Sydney, NSW',
    short: 'Multi-agent simulations that measure how AI agents influence human opinion.',
    points: [
      'Helped scope multi-agent social simulations that measure how AI agents influence human opinion.',
      'Replicated and evaluated a pipeline that extracts persona vectors from Moltbook data.',
    ],
  },
  {
    title: 'Technical AI Safety & Alignment Fellow',
    org: 'Technical Alignment Research Accelerator (TARA)',
    url: 'https://taraprogram.org',
    dates: 'Mar 2026 – Jun 2026',
    location: 'Sydney, NSW',
    short: 'Interpretability probes, PPO and RLHF in PyTorch, and evaluations for language models.',
    points: [
      'Selected for a competitive Asia-Pacific AI safety fellowship based on the ARENA curriculum.',
      'Implemented interpretability probes, PPO and RLHF in PyTorch.',
      'Built evaluation workflows for language models, including dataset generation and Inspect-based tests.',
    ],
  },
  {
    title: 'AI Research Intern',
    org: 'Truuth',
    url: 'https://truuth.id',
    dates: 'Feb 2026 – Jun 2026',
    location: 'Sydney, NSW',
    short: 'Deep learning models that detect deepfakes, identity fraud and tampered documents.',
    points: [
      'Reproduced and evaluated deep learning models for deepfake detection, identity fraud and document tampering.',
      'Ran training jobs and experiments on AWS SageMaker and Amazon S3.',
      'Compared results across model checkpoints and worked with engineers to move findings towards production.',
    ],
  },
];

export const otherExperience: Role[] = [
  {
    title: 'Business and Systems Analyst',
    org: 'Real Dreams and Associates',
    url: 'https://rdreams.com.au',
    dates: 'Dec 2024 – Present',
    location: 'Sydney, NSW',
    points: [
      'Manage CRM records and workflows, and support improvements to internal processes and systems.',
    ],
  },
];

export const founderWork: Role[] = [
  {
    title: 'Founder',
    org: 'Heynomad',
    dates: 'Oct 2021 – Dec 2021',
    points: [
      'Led product development and user research for a mobile app connecting travellers. It reached a few hundred users before closing.',
    ],
  },
  {
    title: 'Founding Member & Communications Lead',
    org: 'Macquarie University Nepalese Students Association (MUNSA)',
    dates: '2025/26',
    points: [
      'Helped set up a student association and run communications and events for a community of 100+ members.',
    ],
  },
  {
    title: 'Sergeant at Arms and VP Membership',
    org: 'Pokhara Toastmasters Club',
    dates: 'Mar 2023 – Jun 2024',
    points: ['Ran weekly meetings and led membership recruitment.'],
  },
];

export const education: Role[] = [
  {
    title: 'Master of Information Technology (Artificial Intelligence)',
    org: 'Macquarie University',
    dates: 'Jul 2024 – Jun 2026',
    location: 'Sydney, NSW',
    points: [
      'WAM 80.0 (Distinction).',
      'Coursework: Deep Neural Networks, Advanced Computer Vision, Generative Modelling, Reinforcement Learning, Graph Neural Networks, Multi-Agent Systems, Natural Language Processing.',
    ],
  },
  {
    title: 'Bachelor of Engineering (Civil Engineering)',
    org: 'Pokhara University',
    dates: 'Sep 2018 – Aug 2023',
    location: 'Pokhara, Nepal',
    points: [],
  },
];

export const skills = [
  { group: 'Programming', items: 'Python, SQL, Git/GitHub' },
  {
    group: 'Frameworks and tools',
    items:
      'PyTorch, Hugging Face Transformers, scikit-learn, FastAPI, Docker, AWS SageMaker, Amazon S3',
  },
  {
    group: 'AI/ML',
    items:
      'Deep learning, computer vision, NLP, large language models, reinforcement learning, multi-agent systems',
  },
  { group: 'Evaluation', items: 'Model evaluation, benchmarking, experimental design, Inspect' },
];

export const certifications = [
  'Stanford Online: Supervised Machine Learning',
  'Hugging Face: LLM Fundamentals',
  'Neo4j: Graph Database Fundamentals',
];

export const languages = 'English, Hindi, Nepali';

export interface Project {
  slug: string;
  name: string;
  /** Leave out when the code shouldn't be linked. */
  url?: string;
  stack: string;
  credit: string;
  /** One or two lines for the home page. */
  short: string;
  /** The full version, for the projects and resume pages. */
  summary: string;
  note?: string;
}

// Every project gets the same space on the home page, in this order.
// `slug` picks the drawing in src/components/ProjectArt.astro.
export const projects: Project[] = [
  {
    slug: 'weak-to-strong',
    name: 'Weak-to-Strong Generalization',
    url: 'https://github.com/sunilbastola/weak_to_strong_generalization',
    stack: 'PyTorch, Hugging Face',
    credit: 'Solo replication, adapted from OpenAI’s released code',
    short:
      'Can a weak model teach a stronger one? Llama reached 86.7% learning only from a model that scored 85.2%.',
    summary:
      'I adapted OpenAI’s code to test whether a weak model can teach a stronger one, using science questions from the SciQ dataset. Qwen2.5-0.5B scored 85.2%. Llama-3.2-3B, taught only by Qwen, scored 86.7%, and 89.4% when taught with the true answers.',
    note: 'This is one run with one random seed, so treat it as a demonstration and not a finding.',
  },
  {
    slug: 'recidivism-bias',
    name: 'Recidivism Bias Check',
    url: 'https://github.com/sunilbastola/comp6400',
    stack: 'Python, pandas, scikit-learn',
    credit: 'Solo coursework, from a template set by the university',
    short:
      'A model that never saw race still wrongly flagged 49% of African-American defendants, against 37% of white defendants.',
    summary:
      'I trained a neural network on the COMPAS court records to predict reoffending, then measured who it gets wrong. It never saw race as an input. It still wrongly flagged 49% of African-American defendants who had not reoffended, against 37% of white defendants.',
    note: 'The model is only 62% accurate overall, which is part of the lesson.',
  },
  {
    slug: 'pasta-robot',
    name: 'Pasta-Recognising Robot',
    stack: 'PyTorch, ResNet50, ROS 2',
    credit: 'Group coursework with five classmates. I wrote the deployment report',
    short:
      'A robot that recognises pasta through its camera and moves differently for each shape. 95% accurate on its own photos. Group coursework.',
    summary:
      'We fine-tuned an image classifier on 21 pasta shapes, adapted it to a robot’s own camera and ran it live. The robot drives forward for fettuccine, turns right for fusilli and reverses for penne. The adapted model got 40 of 42 test photos right.',
  },
  {
    slug: 'vision-inspector',
    name: 'Local Vision Model Inspector',
    url: 'https://github.com/sunilbastola/vllm-inspect',
    stack: 'Python, MLX, Qwen2.5-VL',
    credit: 'Solo project, in progress',
    short:
      'Runs a vision model on a laptop to review screenshots, and times every step. In progress.',
    summary:
      'A tool that reviews interface screenshots with a vision model running entirely on a Mac. It records load time, time to first token, generation speed and memory use. Checked, structured output comes next.',
  },
  {
    slug: 'socrates',
    name: 'Socrates AI',
    url: 'https://github.com/sunilbastola/socrates_chat',
    stack: 'React, FastAPI, Docker, Llama 3.1',
    credit: 'Solo project',
    short:
      'A chat app told to hold back the answer and reply with a question that makes you think.',
    summary:
      'A chat app that teaches the way Socrates did. It is told to hold back direct answers and end every reply with a question. I built and deployed it with a React front end and a containerised FastAPI backend.',
  },
  {
    slug: 'resume-analyser',
    name: 'AI Resume Analyser',
    url: 'https://github.com/sunilbastola/ai-resume-analyzer',
    stack: 'FastAPI, Sentence Transformers, JavaScript',
    credit: 'Solo project',
    short: 'Scores a resume against a job description by comparing what the two texts mean.',
    summary:
      'A web app and API that score a resume against a job description using sentence embeddings.',
  },
  {
    slug: 'paper-recommender',
    name: 'Research Paper Recommender',
    url: 'https://github.com/sunilbastola/paper_recommender',
    stack: 'scikit-learn, Sentence Transformers, Gemini, Streamlit',
    credit: 'Group coursework. I contributed the technical analysis and the Streamlit app',
    short: 'Searches arXiv and suggests papers close to the one you need. Group coursework.',
    summary: 'A tool that searches and recommends arXiv papers.',
  },
];
