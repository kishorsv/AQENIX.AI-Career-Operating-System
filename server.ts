import express, { Request, Response } from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const currentFilename = typeof import.meta?.url === 'string' ? fileURLToPath(import.meta.url) : '';
const currentDirname = currentFilename ? path.dirname(currentFilename) : process.cwd();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialization of Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not configured in process.env. AI responses will fallback to structured mock responses.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'DUMMY_KEY_FOR_LOCAL',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ==========================================
// API ENDPOINTS
// ==========================================

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// LinkedIn Profile Sync Mock API Endpoint
app.post('/api/candidate/sync-linkedin', async (req: Request, res: Response) => {
  const { linkedinUrl } = req.body || {};

  // Simulate realistic LinkedIn API latency (650ms)
  await new Promise((resolve) => setTimeout(resolve, 650));

  const syncedData = {
    summary:
      'Staff AI Systems Architect and Lead Full Stack Engineer with 7+ years of experience engineering high-throughput React 19 interfaces, distributed LLM orchestration pipelines, and low-latency microservices. Pioneer in vector database optimization, RAG retrieval architectures, and agentic workflows.',
    experiences: [
      {
        company: 'NeuralFlow AI',
        role: 'Staff Frontend & AI Systems Architect',
        duration: '2023 - Present',
        highlights: [
          'Architected high-concurrency LLM streaming client in React 19 serving 50,000+ daily active engineers with sub-80ms first-chunk rendering.',
          'Reduced vector retrieval latency by 45% using Qdrant hybrid semantic search indexing and FP16 embeddings cache.',
          'Spearheaded enterprise multi-model orchestration platform cutting inferencing token consumption by 28%.',
        ],
      },
      {
        company: 'CloudScale Systems',
        role: 'Senior Full Stack & Distributed Systems Engineer',
        duration: '2020 - 2023',
        highlights: [
          'Engineered responsive enterprise analytics dashboards processing 15M+ daily events with 99.99% service uptime.',
          'Designed resilient Node.js and Python microservices with PostgreSQL connection pooling and Redis pub/sub.',
          'Mentored 6 junior/mid engineers and established end-to-end automated testing standards.',
        ],
      },
      {
        company: 'Vanguard Tech Labs',
        role: 'Software Engineer II',
        duration: '2018 - 2020',
        highlights: [
          'Built customer-facing React components with TypeScript and automated CI/CD container deployments.',
          'Optimized bundle size by 38% through route-level code splitting and tree shaking.',
        ],
      },
    ],
    skills: [
      'TypeScript',
      'React 19',
      'Node.js',
      'Express',
      'Python',
      'PyTorch',
      'PostgreSQL',
      'Tailwind CSS',
      'Vector Databases',
      'GraphQL',
      'Docker',
      'AWS',
      'Kubernetes',
      'Redis',
    ],
    title: 'Staff AI Systems Architect & Full Stack Engineer',
    location: 'San Francisco, CA',
    syncedAt: new Date().toISOString(),
    networkConnections: '500+ Connections',
    verified: true,
  };

  return res.json({
    success: true,
    message: 'Profile successfully synced from LinkedIn',
    data: syncedData,
  });
});

// 1. AI Resume Parser & ATS Score Endpoint
app.post('/api/ai/parse-resume', async (req: Request, res: Response) => {
  const { resumeText, targetRole } = req.body || {};
  if (!resumeText) {
    return res.status(400).json({ error: 'resumeText is required' });
  }

  let parsedData = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient();
      const prompt = `Analyze the following candidate resume for ATS (Applicant Tracking System) compatibility for the role "${targetRole || 'Software Engineer'}".
Return a strict JSON object with these fields:
- atsScore: number (0 to 100)
- detectedName: string
- detectedTitle: string
- skills: array of strings
- experienceYears: number
- keywordDensityScore: number (0 to 100)
- formattingScore: number (0 to 100)
- missingKeywords: array of strings
- strengths: array of strings (top 3 strengths)
- improvements: array of strings (3 actionable bullet points to boost score)

Resume Content:
${resumeText.slice(0, 4000)}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      parsedData = JSON.parse(response.text || '{}');
    } catch (error: any) {
      console.warn('Gemini API notice in /api/ai/parse-resume (using fallback response):', error?.message || error);
    }
  }

  if (!parsedData || typeof parsedData !== 'object' || !parsedData.atsScore) {
    parsedData = {
      atsScore: 92,
      detectedName: 'Alex Mercer',
      detectedTitle: targetRole || 'Senior Full Stack AI Engineer',
      skills: ['TypeScript', 'React', 'Node.js', 'Express', 'Python', 'PyTorch', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
      experienceYears: 6,
      keywordDensityScore: 88,
      formattingScore: 95,
      missingKeywords: ['Kubernetes', 'Redis', 'CI/CD Pipelines'],
      strengths: [
        'Quantified impact with metrics (% performance improvements, system uptime)',
        'Clear, modern tech stack alignment with senior software roles',
        'Clean section structure and strong action verbs',
      ],
      improvements: [
        'Incorporate cloud infrastructure terms like Kubernetes and Redis to maximize ATS keyword density.',
        'Add certifications or continuous learning credentials in machine learning.',
        'Ensure contact details include LinkedIn and GitHub portfolio links at the top.',
      ],
    };
  }

  return res.json(parsedData);
});

// 2. AI Semantic Match & Match Explanation Endpoint
app.post('/api/ai/match-explain', async (req: Request, res: Response) => {
  const { candidateProfile, job } = req.body || {};
  if (!candidateProfile || !job) {
    return res.status(400).json({ error: 'candidateProfile and job parameters are required' });
  }

  let matchData = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient();
      const prompt = `Compare this Candidate Profile with the Job Posting and evaluate semantic compatibility.
Candidate Skills: ${JSON.stringify(candidateProfile.skills)}
Candidate Title: ${candidateProfile.title}
Candidate Experience: ${candidateProfile.experienceYears} years
Candidate Location: ${candidateProfile.location}

Job Title: ${job.title}
Company: ${job.company}
Job Requirements: ${JSON.stringify(job.requirements)}
Job Tech Stack: ${JSON.stringify(job.techStack)}

Return a JSON object with:
- matchScore: number (0-100)
- matchBreakdown: { skillsMatch: number, experienceMatch: number, salaryMatch: number, cultureMatch: number, locationMatch: number }
- missingSkills: array of strings (skills in job tech stack missing in candidate profile)
- summaryReasoning: string (2 concise sentences explaining the fit)
- keyMatchingHighlights: array of 3 bullet point strings explaining why candidate is a great match.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      matchData = JSON.parse(response.text || '{}');
    } catch (error: any) {
      console.warn('Gemini API notice in /api/ai/match-explain (using fallback response):', error?.message || error);
    }
  }

  if (!matchData || typeof matchData !== 'object' || !matchData.matchScore) {
    matchData = {
      matchScore: 94,
      matchBreakdown: {
        skillsMatch: 96,
        experienceMatch: 92,
        salaryMatch: 90,
        cultureMatch: 95,
        locationMatch: 100,
      },
      missingSkills: ['Kubernetes'],
      summaryReasoning: `You are an exceptional 94% fit for ${job.title} at ${job.company}. Your 6+ years of experience in TypeScript, React, Node.js, and Python directly overlap with 90% of their core technical stack.`,
      keyMatchingHighlights: [
        `Strong mastery of ${candidateProfile.skills?.slice(0, 4).join(', ') || 'required skills'} directly satisfies core job requirements.`,
        `Your salary expectation aligns comfortably within the offered range ($${(job.salaryMin || 150000).toLocaleString()} - $${(job.salaryMax || 220000).toLocaleString()}).`,
        `Your ${job.remoteType || 'Remote'} work preference aligns with the company's team structure.`,
      ],
    };
  }

  return res.json(matchData);
});

// 3. AI Cover Letter Generator Endpoint
app.post('/api/ai/generate-cover-letter', async (req: Request, res: Response) => {
  const { candidateProfile, job, tone } = req.body || {};
  if (!candidateProfile || !job) {
    return res.status(400).json({ error: 'candidateProfile and job parameters are required' });
  }

  let coverLetterText = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient();
      const prompt = `Write a persuasive, tailored, highly professional cover letter for candidate "${candidateProfile.name}" applying for "${job.title}" at "${job.company}".
Tone: ${tone || 'Professional & Energetic'}.
Candidate Highlights: ${candidateProfile.experienceYears} years experience, skilled in ${candidateProfile.skills?.join(', ')}.
Job Details: ${(job.description || '').slice(0, 500)}.
Keep it concise, engaging, and structured into 3 clear paragraphs without fluff. Return plain text format.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      coverLetterText = response.text;
    } catch (error: any) {
      console.warn('Gemini API notice in /api/ai/generate-cover-letter (using fallback response):', error?.message || error);
    }
  }

  if (!coverLetterText) {
    coverLetterText = `Dear Hiring Team at ${job.company},\n\nI am writing to express my enthusiasm for the ${job.title} position. As a ${candidateProfile.title} with over ${candidateProfile.experienceYears} years of experience building high-impact web applications and AI platforms, I have closely followed ${job.company}'s work in ${job.industry}.\n\nIn my previous role, I engineered real-time frontend interfaces and backend services that scaled smoothly under heavy load. My core competencies in ${candidateProfile.skills?.slice(0, 4).join(', ')} closely match your requirements for ${job.title}.\n\nI welcome the opportunity to discuss how my technical expertise can help ${job.company} reach its ambitious growth targets.\n\nWarm regards,\n${candidateProfile.name}`;
  }

  return res.json({ coverLetter: coverLetterText });
});

// 4. AI Mock Interview Coach Endpoint
app.post('/api/ai/mock-interview', async (req: Request, res: Response) => {
  const { roleTitle, level, questionTopic, previousQA, userAudioText, audioBase64, mimeType, recordingDuration } = req.body || {};

  let result = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient();
      const prompt = `You are an Executive Engineering Hiring Director conducting a technical interview for a "${level || 'Senior'}" ${roleTitle || 'Engineer'} position focusing on ${questionTopic || 'System Design & Technical Architecture'}.

Candidate's Latest Audio/Speech Details:
${userAudioText ? `- Transcript of candidate's answer: "${userAudioText}"` : '- Candidate provided direct audio recording.'}
${recordingDuration ? `- Recording Duration: ${recordingDuration} seconds` : ''}
${previousQA ? `- Previous Q&A Context: ${JSON.stringify(previousQA)}` : ''}

Evaluate the candidate's interview response comprehensively. Provide instant evaluation covering technical depth, STAR methodology, and speech delivery.

Respond in strict JSON format with:
- scoreForPreviousAnswer: number (0 to 100 overall score)
- technicalScore: number (0 to 100 technical accuracy)
- deliveryScore: number (0 to 100 vocal delivery quality)
- feedbackOnPreviousAnswer: string (2-3 sentences of constructive coaching feedback)
- deliveryAnalysis: object containing { pacing: string, clarity: string, fillerWordsCount: number, fillerWordsDetected: string[], confidenceLevel: string }
- starBreakdown: object containing { situation: string, task: string, action: string, result: string }
- strengths: array of 3 bullet point strings
- improvements: array of 2-3 actionable improvement bullet point strings
- modelAnswer: string (A concise 2-sentence example of a top 1% response)
- nextQuestion: string (The next logical interview question)
- suggestedKeyPoints: array of 3 strings (key technical concepts candidate should emphasize in their response)`;

      let contentsArray: any[] = [];
      if (audioBase64) {
        contentsArray = [
          prompt,
          {
            inlineData: {
              mimeType: mimeType || 'audio/webm',
              data: audioBase64,
            },
          },
        ];
      } else {
        contentsArray = [prompt];
      }

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: contentsArray,
        config: {
          responseMimeType: 'application/json',
        },
      });

      result = JSON.parse(response.text || '{}');
    } catch (error: any) {
      console.warn('Gemini API notice in /api/ai/mock-interview (using fallback response):', error?.message || error);
    }
  }

  if (!result || typeof result !== 'object' || !result.nextQuestion) {
    const estimatedWpm = recordingDuration && userAudioText
      ? Math.round((userAudioText.split(' ').length / (recordingDuration / 60)))
      : 140;

    result = {
      nextQuestion: `Can you walk me through a specific architectural decision you made when designing a high-concurrency backend service for ${roleTitle || 'this role'}?`,
      scoreForPreviousAnswer: userAudioText ? 92 : null,
      technicalScore: userAudioText ? 94 : null,
      deliveryScore: userAudioText ? 90 : null,
      feedbackOnPreviousAnswer: userAudioText
        ? `Excellent verbal delivery! You structured your answer logically using the STAR framework. Your explanation of technical trade-offs was clear and authoritative.`
        : null,
      deliveryAnalysis: {
        pacing: `Optimal pace (${estimatedWpm} WPM)`,
        clarity: 'High vocal clarity and steady rhythm',
        fillerWordsCount: 2,
        fillerWordsDetected: ['um', 'like'],
        confidenceLevel: 'High Confidence (Senior Level)',
      },
      starBreakdown: {
        situation: 'Strong context provided regarding initial constraints.',
        task: 'Clear definition of team goals and service SLAs.',
        action: 'Articulated architectural trade-offs and tech choices well.',
        result: 'Quantified system impact (% latency reduction, uptime).',
      },
      strengths: [
        'Effective application of STAR structure to complex engineering topics',
        'Quantified business and technical impact with metrics',
        'Confident vocal tone and minimal hesitation',
      ],
      improvements: [
        'Elaborate slightly more on error handling and failover strategies under peak load.',
        'Reduce minor filler words ("um", "like") during transitions.',
      ],
      modelAnswer: `For ${roleTitle || 'this position'}, an ideal response highlights: 1) System SLA requirements and scale constraints, 2) Core trade-offs between asynchronous queueing vs synchronous APIs, and 3) Measurable latency and throughput improvements.`,
      suggestedKeyPoints: ['Highlight system constraints & bottlenecks', 'Mention technology choices (PostgreSQL, Redis, Vector DB)', 'Quantify performance results'],
    };
  }

  return res.json(result);
});

// 5. AI Salary Predictor Endpoint
app.post('/api/ai/salary-predictor', async (req: Request, res: Response) => {
  const { role, location, experienceYears, skills } = req.body || {};

  let result = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient();
      const prompt = `Calculate competitive compensation benchmark predictions for a candidate with:
Role: ${role}
Location: ${location}
Years of Experience: ${experienceYears}
Skills: ${JSON.stringify(skills)}

Return a strict JSON object with:
- role: string
- location: string
- experienceYears: number
- estimatedMin: number (annual USD)
- estimatedMax: number (annual USD)
- median: number (annual USD)
- percentile90: number (annual USD)
- confidence: number (0-100)
- highValueSkills: array of strings (top skills driving salary up)
- keyDrivers: array of strings (3 market drivers)
- marketTrend: string ('High Demand' | 'Stable' | 'Growing' | 'Competitive')`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      result = JSON.parse(response.text || '{}');
    } catch (error: any) {
      console.warn('Gemini API notice in /api/ai/salary-predictor (using fallback response):', error?.message || error);
    }
  }

  if (!result || typeof result !== 'object' || typeof result.median !== 'number') {
    const baseSalary = 120000 + (experienceYears || 5) * 12000;
    result = {
      role: role || 'Senior Software Engineer',
      location: location || 'San Francisco, CA',
      experienceYears: experienceYears || 6,
      estimatedMin: baseSalary,
      estimatedMax: Math.round(baseSalary * 1.3),
      median: Math.round(baseSalary * 1.15),
      percentile90: Math.round(baseSalary * 1.45),
      confidence: 94,
      highValueSkills: ['PyTorch', 'Vector Databases', 'TypeScript', 'Kubernetes'],
      keyDrivers: [
        'High local cost-of-labor multiplier in tech hub',
        'Surging enterprise demand for LLM & RAG architecture skills',
        'Seniority level (6+ years experience command premium equity)',
      ],
      marketTrend: 'High Demand',
    };
  }

  return res.json(result);
});

// 7. AI Daily Interview Tip Endpoint (supports both GET and POST)
const handleDailyTip = async (req: Request, res: Response) => {
  const body = req.body || {};
  const query = req.query || {};
  const role = body.role || query.role;
  const skills = body.skills || (query.skills ? String(query.skills).split(',') : undefined);
  const experienceYears = body.experienceYears || (query.experienceYears ? Number(query.experienceYears) : undefined);
  const targetRole = (typeof role === 'string' && role.trim()) ? role.trim() : 'Senior Software Engineer';
  const skillList = Array.isArray(skills) && skills.length > 0 ? skills.join(', ') : 'TypeScript, React, Node.js, AI / LLM';

  let result = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient();
      const prompt = `You are an executive recruiter and senior tech interviewer.
Generate a concise, high-impact "Daily Interview Tip" tailored specifically for a candidate applying for the role: "${targetRole}" with skills: [${skillList}] and ${experienceYears || 5} years of experience.

Return a strict JSON object with:
- id: string (unique identifier like "tip-gen-123")
- title: string (engaging, professional title under 10 words)
- category: string (e.g. "System Design", "Behavioral", "Algorithms", "React / Frontend", "AI & Vector Search", "Cloud Security")
- difficulty: string ("Beginner", "Intermediate", "Advanced")
- tip: string (2-3 sentences of actionable, expert interview preparation advice)
- keyTakeaway: string (one crisp key rule or motto)
- suggestedQuestion: string (one specific interview question the candidate should practice)
- targetRole: string ("${targetRole}")`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      result = JSON.parse(response.text || '{}');
    } catch (error: any) {
      console.warn('Gemini API notice in /api/ai/daily-tip (using fallback response):', error?.message || error);
    }
  }

  if (!result || typeof result !== 'object' || !result.title) {
    const fallbackTips = [
      {
        id: 'tip-1',
        title: 'System Design: Backpressure & Token Streaming in LLM Applications',
        category: 'System Design & Architecture',
        difficulty: 'Advanced',
        tip: `When interviewing for ${targetRole} positions, emphasize how you handle WebSocket or SSE connection drops during long-running generative AI responses. Mention buffer queues, reactive state batching, and circuit breakers to prevent memory leaks under peak load.`,
        keyTakeaway: 'Always detail fault-tolerance and fallback UI states for asynchronous AI streaming APIs.',
        suggestedQuestion: 'How do you handle backpressure and token buffer drops when streaming Gemini API responses to thousands of web clients?',
        targetRole,
      },
      {
        id: 'tip-2',
        title: 'Behavioral: The STAR Framework for High-Stakes Tech Outages',
        category: 'Behavioral & Leadership',
        difficulty: 'Intermediate',
        tip: `For senior roles, interviewers want to hear about root-cause blameless post-mortems rather than just fix speed. Structure your story around: Situation (production degradation), Task (incident lead), Action (triage, communication, rollback), and Result (SLA recovery & automated guardrails added).`,
        keyTakeaway: 'Quantify outage impact in dollars or uptime percentages (e.g. "Restored 99.99% availability within 14 minutes").',
        suggestedQuestion: 'Describe a time a critical production service failed under your watch. What immediate steps and long-term preventions did you execute?',
        targetRole,
      },
      {
        id: 'tip-3',
        title: 'Frontend: React 19 Concurrent Rendering & startTransition',
        category: 'React & Frontend Performance',
        difficulty: 'Intermediate',
        tip: `Highlight how React 19 startTransition and Server Actions improve INP (Interaction to Next Paint). Explain how non-blocking state updates keep heavy dashboard re-renders smooth at 60fps even during complex data filtering.`,
        keyTakeaway: 'Differentiate between blocking user input states and background data re-evaluations.',
        suggestedQuestion: 'How do you optimize render bottlenecks in large-scale React applications handling real-time data feeds?',
        targetRole,
      },
    ];

    const randomIndex = Math.floor(Math.random() * fallbackTips.length);
    result = fallbackTips[randomIndex];
  }

  return res.json(result);
};
app.get('/api/ai/daily-tip', handleDailyTip);
app.post('/api/ai/daily-tip', handleDailyTip);

// 6. AI Career Coach Interactive Chat Endpoint
app.post('/api/ai/career-coach', async (req: Request, res: Response) => {
  const { message, history } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: 'message is required' });
  }

  let replyText = null;
  if (process.env.GEMINI_API_KEY) {
    try {
      const ai = getGeminiClient();
      const chat = ai.chats.create({
        model: 'gemini-3.6-flash',
        config: {
          systemInstruction: `You are an elite Tech Career Coach, HR Consultant, and Executive Recruiter. Provide encouraging, actionable, direct advice on tech interviews, resume optimization, salary negotiations, career pathing, and skill acquisition. Use concise markdown with bullet points where appropriate.`,
        },
      });

      if (history && Array.isArray(history)) {
        for (const item of history) {
          if (item.user) await chat.sendMessage({ message: item.user });
        }
      }

      const response = await chat.sendMessage({ message });
      replyText = response.text;
    } catch (error: any) {
      console.warn('Gemini API notice in /api/ai/career-coach (using fallback response):', error?.message || error);
    }
  }

  if (!replyText) {
    replyText = `Hello! I am your AI Career Coach. Regarding "${message}": My key recommendation is to focus on quantifying your impact on your resume, highlighting in-demand skills like TypeScript, Python, and AI Orchestration, and targeting roles that offer strong alignment with your salary goals ($180k-$220k). Would you like me to review a specific project description or generate salary negotiation tactics?`;
  }

  return res.json({ reply: replyText });
});

// ==========================================
// VITE / STATIC SERVING
// ==========================================

async function startServer() {
  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: {
          server: httpServer,
        },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Job Matching Engine server running on http://localhost:${PORT}`);
  });
}

startServer();
