import { StakeholderSolution } from '../types';

export const STAKEHOLDER_SOLUTIONS: StakeholderSolution[] = [
  {
    stakeholder: 'YOUTH',
    icon: 'Sparkles',
    tagline: 'From Passive Consumers to Sovereign Architects of India’s Future',
    impactMetric: 'Individual Agency & Emotional Resilience',
    corePillars: [
      {
        title: 'Critical Thinking & Cognitive Sovereignty',
        description: 'Cultivating the habit of asking "Who benefits from me believing this?" before reacting to viral content, lifestyle flexes, or outrage bait.',
        practicalAction: 'Perform a monthly digital audit: unfollow accounts that incite anxiety or materialism; follow grassroot researchers, makers, and scientists.',
      },
      {
        title: 'Emotional Intelligence (EQ) & Self-Awareness',
        description: 'Recognizing that vulnerability, failure, and rejection are universal human experiences rather than permanent reflections of worth.',
        practicalAction: 'Practice naming emotional states (frustration, envy, loneliness) instead of immediately numbing them with gaming, reels, or defensive hostility.',
      },
      {
        title: 'Digital Discipline & Sleep Architecture',
        description: 'Protecting cognitive bandwidth and deep work capability by enforcing clear operational boundaries around smartphone usage.',
        practicalAction: 'Institute an irrevocable "no-screens in bed" rule 45 minutes before sleep; replace infinite scroll with 20 minutes of physical reading or journaling.',
      },
      {
        title: 'Depth-Over-Spectacle Skill Mastery',
        description: 'Focusing on building compounding, hard-to-replicate skills (coding, hardware engineering, writing, research, negotiation) rather than chasing superficial social media clout.',
        practicalAction: 'Commit to the 100-hour mastery challenge: build one complete tangible project (a working software tool, research paper, community initiative) from scratch.',
      },
      {
        title: 'Responsible Independence over Arrogance',
        description: 'Understanding that authentic strength does not require shouting down others or rejecting sound counsel. True rebellion creates new solutions rather than merely complaining.',
        practicalAction: 'Practice disagreeing with teachers or elders with supreme poise, well-researched facts, and unshakeable respect.',
      },
    ],
  },
  {
    stakeholder: 'PARENTS',
    icon: 'HeartHandshake',
    tagline: 'Transitioning from Anxious Overseers to Trusted Life Anchors',
    impactMetric: 'Family Emotional Safety & Reduced Academic Trauma',
    corePillars: [
      {
        title: 'Unconditional Emotional Baseline',
        description: 'Ensuring your child deeply feels that your love, respect, and shelter are permanent constants, completely unaffected by exam ranks or placement packages.',
        practicalAction: 'Explicitly tell your child: "Your happiness, character, and mental health matter far more to me than any entrance examination or marks sheet."',
      },
      {
        title: 'Active, Non-Evaluative Listening',
        description: 'Creating a conversational space where young people can share their fears, confusions, and mistakes without immediate moral lecturing or punishment.',
        practicalAction: 'Hold one 30-minute conversation each week with zero discussion of studies, marks, future jobs, or comparisons with other children.',
      },
      {
        title: 'Abandoning the "Sharma Ji Ka Beta" Comparison',
        description: 'Recognizing that comparison never inspires excellence; it breeds deep-seated resentment, shame, and fractured self-worth in developing minds.',
        practicalAction: 'Celebrate your child’s incremental progress against their own past baseline rather than pitting them against relatives or neighborhood peers.',
      },
      {
        title: 'Modern Career Horizon Literacy',
        description: 'Educating yourself on the rapidly changing economic landscape where AI, design, green technology, biotechnology, and entrepreneurship offer thriving futures outside conventional paths.',
        practicalAction: 'Encourage exploration of emerging vocations and support internships that develop real-world problem-solving abilities.',
      },
    ],
  },
  {
    stakeholder: 'EDUCATIONAL INSTITUTIONS',
    icon: 'GraduationCap',
    tagline: 'Evolving from Test Factories to Holistic Centers of Human Excellence',
    impactMetric: 'Employability, Mental Health & Scientific Rigour',
    corePillars: [
      {
        title: 'Experiential & Project-Centric Pedagogy',
        description: 'Dismantling reliance on pure memorization and moving towards collaborative, open-ended problem solving aligned with National Education Policy (NEP 2020).',
        practicalAction: 'Dedicate 30% of course credits to interdisciplinary group projects where students solve tangible local community or industrial challenges.',
      },
      {
        title: 'Institutionalized Mental Health & Mentorship',
        description: 'Normalizing psychological counseling by embedding qualified, non-stigmatizing therapists and structured peer-mentorship networks on campus.',
        practicalAction: 'Ensure a mandatory 1:25 mentor-to-student ratio where faculty mentors track holistic well-being rather than just academic attendance.',
      },
      {
        title: 'Ethical Digital & AI Literacy',
        description: 'Teaching students how generative AI, recommendation algorithms, and digital tools function behind the scenes so they master the tools rather than becoming captive users.',
        practicalAction: 'Conduct hands-on AI safety and critical media consumption workshops in the first semester for all incoming undergraduates.',
      },
      {
        title: 'Transparent & Ethical Placement Reporting',
        description: 'Ending sensationalist marketing of single outlier CTC packages that distorts expectations and causes mass demoralization.',
        practicalAction: 'Publish comprehensive median and mode compensation statistics along with cost-of-living breakdowns and work-life indicators.',
      },
    ],
  },
  {
    stakeholder: 'SOCIETY & GOVERNMENT',
    icon: 'Building2',
    tagline: 'Building the Structural Ecosystem for India’s Demographic Dividend',
    impactMetric: 'National Productivity, Youth Health & Civic Vitality',
    corePillars: [
      {
        title: 'Tele-MANAS & Grassroots Mental Health Scalability',
        description: 'Expanding round-the-clock, multilingual psychological counseling access via toll-free helpline 14416 into every district and tier-3 town.',
        practicalAction: 'Integrate Tele-MANAS desks with primary health centers (Ayushman Arogya Mandirs) and youth hostels across India.',
      },
      {
        title: 'Industry-Integrated Apprenticeships & PMKVY 4.0',
        description: 'Bridging the 13.4% graduate unemployment rate by mandating paid corporate apprenticeships and hands-on skill vouchers for underprivileged youth.',
        practicalAction: 'Scale the National Apprenticeship Promotion Scheme (NAPS) with special incentives for MSMEs in emerging sectors like electric vehicles and semiconductors.',
      },
      {
        title: 'Stringent Regulation on Youth-Exploitative Platforms',
        description: 'Shielding young brains from predatory real-money gaming apps, micro-lending loan sharks, and aggressive coaching advertisement rackets.',
        practicalAction: 'Enforce strict penalties under Central Consumer Protection Authority (CCPA) for deceptive marketing and addictively designed dark patterns.',
      },
      {
        title: 'Public Infrastructure: Libraries, Sports & Maker Spaces',
        description: 'Reclaiming public urban space for youth so they have healthy, free, offline communal alternatives to digital confinement.',
        practicalAction: 'Fund 10,000 public high-speed digital libraries and multi-sport youth recreation grounds in tier-2/tier-3 municipalities.',
      },
    ],
  },
];

export interface ProblemSolutionMapping {
  threatId: string;
  threatTitle: string;
  conventionalDysfunctionalResponse: string;
  evidenceBasedStructuralSolution: string;
  expectedOutcome: string;
}

export const PROBLEM_SOLUTION_MAPPINGS: ProblemSolutionMapping[] = [
  {
    threatId: 'threat-1',
    threatTitle: 'Negative Influence & Influencer Conformity',
    conventionalDysfunctionalResponse: 'Confiscating mobile phones or banning internet access, leading to secrecy and alienation.',
    evidenceBasedStructuralSolution: 'School-level Media & Information Literacy (MIL) curricula teaching cognitive sovereignty and deconstructing marketing manipulation.',
    expectedOutcome: 'Youth consciously discern sponsored flexes from authentic reality; independent critical reasoning improves.',
  },
  {
    threatId: 'threat-2',
    threatTitle: 'Social Media Saturation & Attention Deficit',
    conventionalDysfunctionalResponse: 'Moralizing lectures on "wasting time" with zero alternatives provided for healthy peer socialization.',
    evidenceBasedStructuralSolution: 'Structural screen-free curfews after 10 PM paired with community sports hubs, library maker spaces, and creative digital production.',
    expectedOutcome: 'Restored REM sleep architecture, enhanced working memory for deep STEM problem-solving, and reduced upward comparison anxiety.',
  },
  {
    threatId: 'threat-3',
    threatTitle: 'Parental Pressure & Kota Syndrome',
    conventionalDysfunctionalResponse: 'Increasing coaching hours, taking heavy debt, and threatening that failure equals a ruined life.',
    evidenceBasedStructuralSolution: 'Mandatory parent workshops on diverse career horizons, unconditional love baselines, and active integration of Tele-MANAS (14416).',
    expectedOutcome: 'Drastic reduction in student self-harm; open communication between adolescents and parents regarding emotional distress.',
  },
  {
    threatId: 'threat-4',
    threatTitle: 'Toxic Competition & Package Obsession',
    conventionalDysfunctionalResponse: 'Sensationalizing single 1-Cr placement headlines and publicly ranking children from rank 1 to last.',
    evidenceBasedStructuralSolution: 'Banning misleading CTC advertising; shifting 40% of college grading to collaborative capstone problem solving.',
    expectedOutcome: 'Transition from zero-sum rivalry to collaborative innovation; engineering graduates capable of cross-functional team R&D.',
  },
  {
    threatId: 'threat-5',
    threatTitle: 'Gaming, Vaping & Behavioral Addictions',
    conventionalDysfunctionalResponse: 'Criminalizing or publicly shaming the student while ignoring root causes of loneliness and academic terror.',
    evidenceBasedStructuralSolution: 'Strict CCPA bans on predatory real-money gaming apps combined with confidential, non-stigmatizing campus wellness centers.',
    expectedOutcome: 'Early intervention for emotional escapism; elimination of predatory student micro-debt and restorative sleep cycles.',
  },
  {
    threatId: 'threat-6',
    threatTitle: 'Ego, Arrogance & Distortion of Freedom',
    conventionalDysfunctionalResponse: 'Authoritarian crackdowns demanding blind obedience, which merely provokes spiteful underground defiance.',
    evidenceBasedStructuralSolution: 'Structured Emotional Intelligence (EQ) training and mandatory 60-hour civic community service (NSS/NCC) connecting youth to real struggles.',
    expectedOutcome: 'Channeling youthful passion into constructive nation-building; emergence of humble, empathetic, and resilient leaders.',
  },
];
