import {
  DemographicDataPoint,
  EmploymentTrendPoint,
  DigitalUsagePoint,
  MentalHealthFactorPoint,
  StateIndicatorPoint,
} from '../types';

export const DEMOGRAPHIC_COHORTS: DemographicDataPoint[] = [
  { ageGroup: '15–19 Years', populationMillions: 122.6, sharePercentage: 8.9, ruralMillions: 84.2, urbanMillions: 38.4 },
  { ageGroup: '20–24 Years', populationMillions: 131.4, sharePercentage: 9.6, ruralMillions: 88.6, urbanMillions: 42.8 },
  { ageGroup: '25–29 Years', populationMillions: 117.4, sharePercentage: 8.6, ruralMillions: 76.8, urbanMillions: 40.6 },
  { ageGroup: '30–34 Years', populationMillions: 108.2, sharePercentage: 7.9, ruralMillions: 70.1, urbanMillions: 38.1 },
  { ageGroup: '35–59 Years', populationMillions: 472.5, sharePercentage: 34.6, ruralMillions: 312.4, urbanMillions: 160.1 },
  { ageGroup: '60+ Years', populationMillions: 141.2, sharePercentage: 10.3, ruralMillions: 96.5, urbanMillions: 44.7 },
];

export const EMPLOYMENT_TRENDS: EmploymentTrendPoint[] = [
  { year: '2017–18', lfprYouth: 38.2, unemploymentYouth: 17.8, unemploymentGraduate: 21.4 },
  { year: '2018–19', lfprYouth: 39.4, unemploymentYouth: 17.2, unemploymentGraduate: 20.1 },
  { year: '2019–20', lfprYouth: 40.8, unemploymentYouth: 15.1, unemploymentGraduate: 17.9 },
  { year: '2020–21', lfprYouth: 41.4, unemploymentYouth: 12.9, unemploymentGraduate: 16.3 },
  { year: '2021–22', lfprYouth: 42.6, unemploymentYouth: 12.4, unemploymentGraduate: 15.0 },
  { year: '2022–23', lfprYouth: 44.1, unemploymentYouth: 10.7, unemploymentGraduate: 13.9 },
  { year: '2023–24', lfprYouth: 45.4, unemploymentYouth: 10.2, unemploymentGraduate: 13.4 },
];

export const DIGITAL_USAGE_BREAKDOWN: DigitalUsagePoint[] = [
  { activity: 'Short-Form Video (Reels/Shorts)', dailyMinutes: 195, category: 'Entertainment', percentageYouthEngaged: 88 },
  { activity: 'Social Messaging & Chat', dailyMinutes: 95, category: 'Communication', percentageYouthEngaged: 94 },
  { activity: 'Long-Form Video (OTT/YouTube)', dailyMinutes: 80, category: 'Entertainment', percentageYouthEngaged: 76 },
  { activity: 'Online Gaming & Fantasy Apps', dailyMinutes: 55, category: 'Gaming', percentageYouthEngaged: 52 },
  { activity: 'EdTech, Skilling & Courses', dailyMinutes: 40, category: 'Education', percentageYouthEngaged: 43 },
  { activity: 'Informational Browsing & News', dailyMinutes: 25, category: 'Information', percentageYouthEngaged: 61 },
];

export const MENTAL_HEALTH_FACTORS: MentalHealthFactorPoint[] = [
  { factor: 'Academic Exam & Rank Anxiety', prevalencePercentage: 46.2, sourceStudy: 'NIMHANS Adolescent Survey' },
  { factor: 'Career Placement & Salary Insecurity', prevalencePercentage: 42.8, sourceStudy: 'TISS Youth Well-Being Study' },
  { factor: 'Parental Comparison & Guilt', prevalencePercentage: 38.5, sourceStudy: 'CPR / Pratham Youth Research' },
  { factor: 'Social Media Relative Deprivation (FOMO)', prevalencePercentage: 34.1, sourceStudy: 'UNICEF South Asia Digital Brief' },
  { factor: 'Sleep Deficit / Circadian Disruption', prevalencePercentage: 31.6, sourceStudy: 'AIIMS Indian Journal of Psychiatry' },
  { factor: 'Peer Rejection & Relationship Stress', prevalencePercentage: 27.9, sourceStudy: 'DU Department of Psychology' },
];

export const STATE_INDICATORS: StateIndicatorPoint[] = [
  { state: 'Kerala', youthLiteracyRate: 99.1, higherEducationGER: 43.2, unemploymentRate: 18.2, zone: 'South' },
  { state: 'Tamil Nadu', youthLiteracyRate: 97.4, higherEducationGER: 47.0, unemploymentRate: 11.4, zone: 'South' },
  { state: 'Karnataka', youthLiteracyRate: 95.8, higherEducationGER: 36.2, unemploymentRate: 7.8, zone: 'South' },
  { state: 'Maharashtra', youthLiteracyRate: 96.2, higherEducationGER: 34.9, unemploymentRate: 8.4, zone: 'West' },
  { state: 'Gujarat', youthLiteracyRate: 94.7, higherEducationGER: 23.8, unemploymentRate: 6.2, zone: 'West' },
  { state: 'Delhi (NCT)', youthLiteracyRate: 98.2, higherEducationGER: 49.3, unemploymentRate: 9.6, zone: 'North' },
  { state: 'Punjab', youthLiteracyRate: 95.1, higherEducationGER: 31.8, unemploymentRate: 13.5, zone: 'North' },
  { state: 'Rajasthan', youthLiteracyRate: 89.2, higherEducationGER: 28.5, unemploymentRate: 16.4, zone: 'North' },
  { state: 'Uttar Pradesh', youthLiteracyRate: 88.5, higherEducationGER: 25.6, unemploymentRate: 9.2, zone: 'Central' },
  { state: 'Madhya Pradesh', youthLiteracyRate: 87.8, higherEducationGER: 28.9, unemploymentRate: 7.4, zone: 'Central' },
  { state: 'Bihar', youthLiteracyRate: 84.1, higherEducationGER: 17.1, unemploymentRate: 13.9, zone: 'East' },
  { state: 'West Bengal', youthLiteracyRate: 93.4, higherEducationGER: 23.2, unemploymentRate: 10.8, zone: 'East' },
  { state: 'Assam', youthLiteracyRate: 91.8, higherEducationGER: 18.7, unemploymentRate: 9.5, zone: 'North-East' },
];

export interface DemographicDividendProjection {
  year: number;
  dependencyRatio: number; // percentage
  youthSharePercentage: number; // 15-29 share %
  workingAgeShare: number; // 15-64 share %
}

export const DEMOGRAPHIC_DIVIDEND_TIMELINE: DemographicDividendProjection[] = [
  { year: 2001, dependencyRatio: 65.1, youthSharePercentage: 26.6, workingAgeShare: 60.5 },
  { year: 2011, dependencyRatio: 54.4, youthSharePercentage: 27.5, workingAgeShare: 64.7 },
  { year: 2021, dependencyRatio: 47.8, youthSharePercentage: 27.2, workingAgeShare: 67.5 },
  { year: 2026, dependencyRatio: 46.8, youthSharePercentage: 26.1, workingAgeShare: 68.4 },
  { year: 2031, dependencyRatio: 46.2, youthSharePercentage: 24.5, workingAgeShare: 68.8 }, // historic lowest dependency
  { year: 2036, dependencyRatio: 47.9, youthSharePercentage: 22.7, workingAgeShare: 67.8 },
  { year: 2041, dependencyRatio: 51.2, youthSharePercentage: 20.8, workingAgeShare: 66.2 },
  { year: 2046, dependencyRatio: 55.4, youthSharePercentage: 19.3, workingAgeShare: 64.3 },
];
