export type UserRole = 'candidate' | 'recruiter' | 'hr_manager' | 'admin' | 'interviewer' | 'guest';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title: string;
  location: string;
  phone?: string;
  bio?: string;
  skills: string[];
  experienceYears: number;
  currentSalary?: number;
  expectedSalary?: number;
  workAuthorization: string;
  remotePreference: 'Remote' | 'Hybrid' | 'Onsite' | 'Any';
  relocation: boolean;
  atsScore: number;
  resumeText?: string;
  resumeFileName?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  education: Array<{
    degree: string;
    field: string;
    institution: string;
    year: string;
  }>;
  experiences: Array<{
    company: string;
    role: string;
    duration: string;
    highlights: string[];
  }>;
  mfaEnabled?: boolean;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  companySize: string;
  industry: string;
  location: string;
  remoteType: 'Remote' | 'Hybrid' | 'Onsite';
  salaryMin: number;
  salaryMax: number;
  currency: string;
  experienceLevel: 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Lead / Executive';
  techStack: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  postedDate: string;
  easyApply: boolean;
  applicantsCount: number;
  matchScore?: number; // Calculated semantic match %
  matchBreakdown?: {
    skillsMatch: number;
    experienceMatch: number;
    salaryMatch: number;
    cultureMatch: number;
    locationMatch: number;
  };
  missingSkills?: string[];
  interviewDifficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Hardcore';
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  companyLogo: string;
  candidateId: string;
  candidateName: string;
  candidateTitle: string;
  candidateAvatar: string;
  candidateEmail: string;
  resumeFileName: string;
  status: 'Applied' | 'Screening' | 'Assessment' | 'Interview' | 'Offer' | 'Rejected';
  matchScore: number;
  coverLetter?: string;
  appliedAt: string;
  notes?: string;
  timeline: Array<{
    status: string;
    date: string;
    note: string;
  }>;
}

export interface DailyInterviewTip {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  tip: string;
  keyTakeaway: string;
  suggestedQuestion?: string;
  targetRole?: string;
}

export interface InterviewSession {
  id: string;
  candidateName: string;
  roleTitle: string;
  company: string;
  date: string;
  mode: 'Mock AI' | 'Live Technical' | 'Behavioral';
  difficulty: string;
  overallScore: number; // 0-100
  communicationRating: number; // 0-10
  confidenceRating: number; // 0-10
  technicalAccuracy: number; // 0-10
  questions: Array<{
    question: string;
    answer: string;
    feedback: string;
    score: number;
  }>;
  starFeedback: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
}

export interface CompanyProfile {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  headquarters: string;
  website: string;
  description: string;
  cultureValues: string[];
  benefits: string[];
  techStack: string[];
  verified: boolean;
  openPositionsCount: number;
}

export interface AISalaryPrediction {
  role: string;
  location: string;
  experienceYears: number;
  estimatedMin: number;
  estimatedMax: number;
  median: number;
  percentile90: number;
  confidence: number;
  highValueSkills: string[];
  keyDrivers: string[];
  marketTrend: 'High Demand' | 'Stable' | 'Growing' | 'Competitive';
}

export interface SkillCourse {
  id: string;
  skillName: string;
  courseTitle: string;
  provider: string;
  duration: string;
  rating: number;
  level: string;
  url: string;
}
