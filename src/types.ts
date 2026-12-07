export interface VerifiedStatistic {
  id: string;
  label: string;
  value: string;
  unit?: string;
  change?: string;
  changePositive?: boolean;
  sourceOrg: string;
  referenceYear: number;
  dataCollectionYear: number;
  populationDefinition: string;
  lastVerificationDate: string;
  sourceUrl: string;
  category: 'demographics' | 'employment' | 'education' | 'digital' | 'health';
  description: string;
}

export interface ThreatCategory {
  id: string;
  number: string;
  title: string;
  tagline: string;
  iconName: string;
  summary: string;
  rootCauses: string[];
  psychologicalMechanisms: string[];
  academicResearch: {
    institution: string;
    citation: string;
    finding: string;
  }[];
  verifiedEvidence: {
    metric: string;
    value: string;
    source: string;
    year: string;
  }[];
  realWorldExample: {
    title: string;
    context: string;
    impact: string;
  };
  consequences: {
    shortTerm: string[];
    longTerm: string[];
  };
  perspectives: {
    youth: string;
    parent: string;
    societal: string;
  };
  solutions: {
    title: string;
    action: string;
    targetGroup: string;
  }[];
  references: {
    title: string;
    source: string;
    url: string;
  }[];
}

export interface RootCauseFactor {
  id: string;
  name: string;
  category: 'family' | 'education' | 'economy' | 'digital' | 'culture' | 'psychology';
  description: string;
  evidenceStrength: 'Established Evidence' | 'Emerging Research' | 'Active Hypothesis';
  threatLinks: string[];
  systemicIntervention: string;
  correlationVsCausationNote: string;
}

export interface StakeholderSolution {
  stakeholder: 'YOUTH' | 'PARENTS' | 'EDUCATIONAL INSTITUTIONS' | 'SOCIETY & GOVERNMENT';
  icon: string;
  tagline: string;
  corePillars: {
    title: string;
    description: string;
    practicalAction: string;
  }[];
  impactMetric: string;
}

export interface ResearchLibraryItem {
  id: string;
  title: string;
  publishingOrg: string;
  organisationType: 'Indian Government' | 'International Agency' | 'Academic Journal';
  publicationYear: number;
  dataCollectionYear: string;
  populationAgeGroup: string;
  sampleSize: string;
  methodology: string;
  majorFindings: string[];
  limitations: string;
  sourceUrl: string;
  verified: boolean;
  category: 'Demographics' | 'Labour & Economy' | 'Mental Health' | 'Digital & Media' | 'Education & Skills';
}

export interface DemographicDataPoint {
  ageGroup: string;
  populationMillions: number;
  sharePercentage: number;
  ruralMillions: number;
  urbanMillions: number;
}

export interface EmploymentTrendPoint {
  year: string;
  lfprYouth: number; // Labour Force Participation Rate %
  unemploymentYouth: number; // Youth unemployment rate %
  unemploymentGraduate: number; // Graduate youth unemployment rate %
}

export interface DigitalUsagePoint {
  activity: string;
  dailyMinutes: number;
  category: string;
  percentageYouthEngaged: number;
}

export interface MentalHealthFactorPoint {
  factor: string;
  prevalencePercentage: number;
  sourceStudy: string;
}

export interface StateIndicatorPoint {
  state: string;
  youthLiteracyRate: number; // %
  higherEducationGER: number; // Gross Enrolment Ratio %
  unemploymentRate: number; // %
  zone: 'North' | 'South' | 'West' | 'East' | 'Central' | 'North-East';
}

export interface CareerPathway {
  id: string;
  title: string;
  category: string;
  description: string;
  growthOutlook: string;
  demandLevel: 'High' | 'Very High' | 'Critical National Priority';
  medianEntrySalaryLPA: string;
  medianMidCareerLPA: string;
  coreSkills: string[];
  emergingTools: string[];
  educationalRoadmap: string[];
  governmentSupportScheme: string;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  category: string;
  location: string;
  locationType: 'On-site' | 'Hybrid' | 'Remote';
  jobType: 'Full-time' | 'Internship' | 'Fellowship' | 'Apprenticeship';
  experienceLevel: 'Entry-Level' | '1-3 Years' | 'College Students' | 'Graduate Trainee';
  stipendOrSalary: string;
  skillsRequired: string[];
  summary: string;
  keyResponsibilities: string[];
  eligibilityCriteria: string;
  applicationLink: string;
  postedDate: string;
  verifiedEmployer: boolean;
}
