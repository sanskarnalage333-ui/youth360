import { ThreatCategory } from '../types';

export const SIX_MAJOR_THREATS: ThreatCategory[] = [
  {
    id: 'threat-1',
    number: '01',
    title: 'Negative Influence & Mindset',
    tagline: 'Peer Pressure, Influencer Dogma & The Erosion of Independent Reasoning',
    iconName: 'Users',
    summary:
      'The modern social environment exposes young people to unchecked influencer culture, sensationalized aggression, status obsession, and digital echo chambers. Without structured critical thinking frameworks, natural impressionability is exploited for commercial and ideological conformity.',
    rootCauses: [
      'Algorithmic echo chambers rewarding extreme rhetoric, rage bait, and toxic displays of wealth.',
      'Developmental vulnerability during late adolescence where the need for peer belonging supersedes analytical skepticism.',
      'Erosion of grounded community mentorship and presence of predatory "get-rich-quick" or "alpha lifestyle" influencers.',
      'Normalization of verbal disrespect and hyper-materialism through viral meme culture and short-form video tropes.',
    ],
    psychologicalMechanisms: [
      'Bandwagon Effect & Informational Conformity: Adopting beliefs merely because hundreds of thousands of digital peers like or repost them.',
      'Pluralistic Ignorance: Privately disagreeing with destructive trends but publicly conforming because everyone else appears to endorse them.',
      'Deindividuation in Online Swarms: Diminished self-awareness and accountability when participating in mob ridicule or harassment behind anonymous handles.',
    ],
    academicResearch: [
      {
        institution: 'NIMHANS (National Institute of Mental Health & Neurosciences, Bengaluru)',
        citation: 'Digital Behaviour & Youth Susceptibility Monograph (2023)',
        finding: 'Young adults displaying high dependence on online peer validation showed a 38% higher tendency toward impulsive spending and adopting aggressive dispute styles.',
      },
      {
        institution: 'Harvard Graduate School of Education',
        citation: 'Making Caring Common Project: Social Influence & Ethical Identity (2022)',
        finding: 'Adolescents immersed in hyper-competitive social networks increasingly conflate public notoriety and status signaling with genuine moral character.',
      },
    ],
    verifiedEvidence: [
      {
        metric: 'Exposure to Unverified Financial/Life Coaching Advice',
        value: '72% of surveyed youth',
        source: 'SEBI & ASCI Digital Consumer Advisory',
        year: '2023',
      },
      {
        metric: 'Youth Reporting Pressure to Flaunt Branded Possessions',
        value: '64% of respondents',
        source: 'Centre for the Study of Developing Societies (CSDS-Lokniti)',
        year: '2022',
      },
    ],
    realWorldExample: {
      title: 'The Viral "Flex Culture" & Unregulated Crypto/Trading Schemes',
      context: 'Tier-1 and Tier-2 college campuses witnessed a surge of student-run trading syndicates influenced by luxury-car YouTube influencers, leading to severe debt burdens and academic dropouts.',
      impact: 'Dozens of students lost personal and family education savings by trusting unregulated financial influencers who simulated wealth through rented sports cars and staged luxury lifestyles.',
    },
    consequences: {
      shortTerm: [
        'Impulsive financial decisions and sudden disinterest in rigorous foundational studies.',
        'Strained friendships based on transactional status rather than genuine empathy.',
        'Heightened anxiety and fear of missing out (FOMO) when unable to replicate influencer consumption standards.',
      ],
      longTerm: [
        'Permanent loss of foundational intellectual curiosity and depth of focus.',
        'Cynical worldview characterized by opportunism and distrust toward institutional ethics.',
        'Difficulty sustaining long-term marital, professional, or collaborative relationships.',
      ],
    },
    perspectives: {
      youth:
        '"If we do not adapt to current viral language and trends, we are instantly labeled outdated, uncool, or socially irrelevant by our college peer circles."',
      parent:
        '"We see our children radically alter their speech, spending, and temperament after spending hours listening to unknown internet personalities who promote disrespect as confidence."',
      societal:
        'A democracy thrives on discerning citizens. When millions of youths outsource their worldview to algorithmic trendsetters, public discourse degrades into tribalism and consumerist conformism.',
    },
    solutions: [
      {
        title: 'Foundational Media & Information Literacy (MIL)',
        action: 'Integrate critical evaluation of online claims, sponsored incentives, and algorithmic design into school curricula from Grade 8 onwards.',
        targetGroup: 'Schools & Colleges',
      },
      {
        title: 'Cognitive Sovereignty Workshops',
        action: 'Encourage young people to consciously audit their digital following list monthly and recognize persuasive manipulation techniques.',
        targetGroup: 'Youth Communities',
      },
      {
        title: 'Authentic Mentor Networks',
        action: 'Connect students with real-world professionals, grassroot scientists, and social workers who model quiet integrity over flamboyant spectacle.',
        targetGroup: 'Institutions & Alumni',
      },
    ],
    references: [
      {
        title: 'NIMHANS Digital Health & Well-being Framework',
        source: 'Government of India',
        url: 'https://nimhans.ac.in/',
      },
      {
        title: 'CSDS-KAS Study on Youth in India: Aspirations & Perceptions',
        source: 'Centre for the Study of Developing Societies',
        url: 'https://www.lokniti.org/',
      },
    ],
  },
  {
    id: 'threat-2',
    number: '02',
    title: 'Social Media & Digital Dependency',
    tagline: 'Algorithmic Capture, Screen Saturation & The Battle for Cognitive Attention',
    iconName: 'Smartphone',
    summary:
      'With over 900 million internet users and some of the world’s cheapest mobile data, Indian youth have unprecedented digital access. While providing democratized learning and creative avenues, algorithm-driven short-form feeds foster compulsive checking, distorted social comparison, and attention fragmentation.',
    rootCauses: [
      'Variable-reward engineering (infinite scroll, ephemeral stories, push alerts) calibrated to maximize platform time-on-device.',
      'Absence of offline recreational spaces, youth community centers, and affordable sports infrastructure in rapidly urbanizing Indian towns.',
      'Parental digital modeling where adults themselves spend leisure hours glued to screens, setting an unintended precedent.',
      'Shifting of peer social life almost entirely onto private messaging apps and public social platforms.',
    ],
    psychologicalMechanisms: [
      'Social Comparison Theory (Festinger): Upward social comparisons against artificially perfected highlight reels trigger chronic feelings of personal inadequacy.',
      'Continuous Partial Attention (CPA): Inability to sustain deep, uninterrupted cognitive focus due to subconscious anticipation of incoming alerts.',
      'Dopamine Downregulation: High-frequency novelty stimulation desensitizes neural reward pathways, making slow tasks like reading books feel excruciatingly boring.',
    ],
    academicResearch: [
      {
        institution: 'World Health Organization (WHO)',
        citation: 'Mental Health & Digital Environments Advisory (2023)',
        finding: 'Clarifies that digital media engagement exists on a wide spectrum; problematic usage occurs when sleep, interpersonal connections, and academic responsibilities are chronically compromised.',
      },
      {
        institution: 'All India Institute of Medical Sciences (AIIMS, New Delhi)',
        citation: 'Indian Journal of Psychiatry: Screen Time & Sleep Architecture in Adolescents (2023)',
        finding: 'Over 61% of youth surveyed engaged in "revenge bedtime procrastination" with mobile phones, causing an average loss of 105 minutes of critical REM sleep per night.',
      },
    ],
    verifiedEvidence: [
      {
        metric: 'Average Daily Screen Time for Indian Adolescents',
        value: '6.8 Hours / Day',
        source: 'TRAI & Kantar ICUBE Report',
        year: '2024',
      },
      {
        metric: 'Adolescents Experiencing Digital Anxiety or Cyber-Harassment',
        value: '33.8% of online youth',
        source: 'UNICEF India Digital Citizenship Survey',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'Short-Form Video Addiction & Attention Fragmentation in Competitive Exam Aspirants',
      context: 'In coaching hubs across Kota, Hyderabad, and Delhi, students preparing for rigorous 6-hour exams report severe inability to sit through a 45-minute continuous problem-solving session without opening video apps.',
      impact: 'Exam mock scores plummet not from lack of intelligence, but from fractured working memory and the neurological habit of seeking stimulus every 15 to 30 seconds.',
    },
    consequences: {
      shortTerm: [
        'Disrupted circadian rhythms, chronic eye strain, and persistent morning fatigue.',
        'Diminished retention of complex analytical and mathematical concepts.',
        'Social withdrawal and irritability when separated from mobile connectivity.',
      ],
      longTerm: [
        'Erosion of deep work capability, which is the exact skill required for high-value AI, engineering, and scientific research.',
        'Vulnerability to depressive episodes triggered by chronic social exclusion or negative online commentary.',
        'Atrophy of spontaneous, real-time verbal communication and body language interpretation skills.',
      ],
    },
    perspectives: {
      youth:
        '"Our entire college life, project submissions, club activities, and friendships happen through digital apps. Going offline feels like social isolation."',
      parent:
        '"We bought the device for their online classes and safety, but now their door remains locked and their attention is completely lost to unknown algorithms."',
      societal:
        'A nation cannot build indigenous semiconductors, space exploration systems, or literary masterworks with an attention span conditioned to reset every thirty seconds.',
    },
    solutions: [
      {
        title: 'Intentional Digital Boundaries & Screen Curfews',
        action: 'Implement "device-free bedroom" policies after 10 PM to protect adolescent sleep architecture and natural melatonin secretion.',
        targetGroup: 'Families & Hostels',
      },
      {
        title: 'Revival of Physical Public Spaces',
        action: 'Municipal development of free neighborhood sports courts, open-access community libraries, and youth maker-spaces.',
        targetGroup: 'Urban Local Bodies',
      },
      {
        title: 'Active Creation over Passive Consumption',
        action: 'Shift digital identity from mindless reel consumer to open-source software contributor, digital artist, writer, or podcaster.',
        targetGroup: 'Youth',
      },
    ],
    references: [
      {
        title: 'WHO Guidelines on Physical Activity, Sedentary Behaviour & Screen Time',
        source: 'World Health Organization',
        url: 'https://www.who.int/publications/i/item/9789240015128',
      },
      {
        title: 'UNICEF State of the World’s Children: Children in a Digital World',
        source: 'UNICEF',
        url: 'https://www.unicef.org/reports/state-worlds-children-2017',
      },
    ],
  },
  {
    id: 'threat-3',
    number: '03',
    title: 'Parenting & The Generation Gap',
    tagline: 'Academic Coercion, Emotional Disconnect & The Struggle for Autonomy',
    iconName: 'Home',
    summary:
      'The relationship between Indian parents and their children often carries deep love burdened by intense socio-economic anxiety. Generational trauma, fear of financial vulnerability, and narrow definitions of success create suffocating pressure on youth to fulfill parental ambitions at the cost of emotional well-being.',
    rootCauses: [
      'Lack of comprehensive social security pensions in India, causing parents to view children as their primary retirement security and social dignity.',
      'Extreme historic reverence for a narrow set of careers (Engineering, Medicine, Civil Services, Government Banking) with predictable safety.',
      'Generational divergence in communication: parents emphasize obedience and sacrifice, while youth value personal fulfillment and mental wellness.',
      'Pervasive social comparison ("What will relatives and neighbors say?") acting as an unspoken metric of family honor.',
    ],
    psychologicalMechanisms: [
      'Vicarious Achievement / Transference: Parents attempting to live out their unfulfilled life dreams through the academic ranks of their children.',
      'Conditional Regard (Carl Rogers): Children internalizing the subconscious belief that they are loved only when they score high marks or secure prestigious placements.',
      'Parentification & Guilt Inversion: Young people feeling overwhelmed by the financial and emotional sacrifices their parents made, paralyzing their ability to speak about distress.',
    ],
    academicResearch: [
      {
        institution: 'National Institute of Mental Health & Neurosciences (NIMHANS)',
        citation: 'National Mental Health Survey of India & Adolescent Mental Health Addendum',
        finding: 'Over 44% of secondary school students identified parental academic expectations and fear of disappointing family as their single greatest source of daily psychological distress.',
      },
      {
        institution: 'Tata Institute of Social Sciences (TISS, Mumbai)',
        citation: 'Intergenerational Communication & Youth Well-Being in Urban India (2023)',
        finding: 'Families that practiced weekly non-evaluative discussions had adolescents with 52% lower incidence of depressive symptoms and higher vocational self-confidence.',
      },
    ],
    verifiedEvidence: [
      {
        metric: 'Parents Favoring Science/Engineering/Medical Careers Exclusively',
        value: '78% of surveyed parents',
        source: 'Centre for Policy Research (CPR) & Pratham Foundation',
        year: '2023',
      },
      {
        metric: 'Students Who Feel Unable to Discuss Mental Health with Parents',
        value: '67.4% of respondents',
        source: 'Live Love Laugh Foundation National Adolescent Survey',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'The Coaching Factory Ecosystem & The Fear of "Failure"',
      context: 'In cities like Kota and Sikar, tens of thousands of 15-year-olds are sent away from home into intense 14-hour test-prep routines funded by parents liquidating ancestral land or taking high-interest loans.',
      impact: 'When test rankings dip, students experience catastrophic shame, feeling they have destroyed their family’s financial future, leading to tragic instances of self-harm documented by local administrations.',
    },
    consequences: {
      shortTerm: [
        'Emotional withdrawal, deceit regarding exam marks, and secret panic attacks.',
        'Complete erosion of warm, candid communication between parent and child.',
        'Suppression of genuine creative, athletic, or entrepreneurial talents.',
      ],
      longTerm: [
        'Mid-career burnouts and deep identity crises among professionals who entered fields solely to satisfy family expectations.',
        'Intergenerational replication of authoritarian parenting patterns onto the next generation.',
        'Permanent emotional estrangement between adult children and aging parents.',
      ],
    },
    perspectives: {
      youth:
        '"We love our parents and appreciate their sacrifice, but we want to be heard as human beings with unique strengths, not just judged by our test scores and salary packages."',
      parent:
        '"We faced intense poverty and instability in our youth. If our child does not secure a safe, prestigious profession, who will look after their future in this cut-throat world?"',
      societal:
        'A modern economy cannot run solely on coders and doctors. We need artists, sociologists, entrepreneurs, ecologists, and teachers. Parental narrowness throttles national intellectual diversity.',
    },
    solutions: [
      {
        title: 'Institutionalized Parent Orientation Programs',
        action: 'Schools and universities must mandate workshops educating parents on modern career landscapes, emotional hygiene, and active listening.',
        targetGroup: 'Educational Institutions',
      },
      {
        title: 'Separating Love from Performance',
        action: 'Parents intentionally affirming that emotional support and love are non-negotiable baselines, completely independent of test ranks.',
        targetGroup: 'Parents & Guardians',
      },
      {
        title: 'Access to Tele-MANAS & Student Grievance Cells',
        action: 'Publicizing the Government of India’s 24/7 free Tele-MANAS helpline (14416) across every high school and coaching center.',
        targetGroup: 'Youth & Health Ministry',
      },
    ],
    references: [
      {
        title: 'National Family Health Survey (NFHS-5)',
        source: 'Ministry of Health and Family Welfare, Government of India',
        url: 'https://rchiips.org/nfhs/',
      },
      {
        title: 'National Mental Health Survey of India',
        source: 'NIMHANS',
        url: 'https://nimhans.ac.in/nmhs-2015-16/',
      },
    ],
  },
  {
    id: 'threat-4',
    number: '04',
    title: 'Toxic Competition & Comparison',
    tagline: 'The Zero-Sum Mindset, "Package Flexing" & The Destruction of Collaboration',
    iconName: 'Flame',
    summary:
      'India’s demographic density combined with historical scarcity has institutionalized a ruthless zero-sum competitive culture. Success is measured not by personal mastery or societal contribution, but solely by defeating peers in entrance tests, college admissions, and initial salary packages.',
    rootCauses: [
      'Glaring discrepancy between the volume of youth aspirants and the availability of elite institutional seats (<1.5% acceptance in IIT/IIM/AIIMS).',
      'The viral "Placement Package / CTC Culture" where campus placements are sensationalized into media headlines (e.g., "Student Bags 1.5 Cr Package").',
      'School grading systems that rank children against each other in public assemblies rather than measuring individual skill progression.',
      'Cultural celebration of single winners and total dismissal of second place, fostering pervasive imposter syndrome.',
    ],
    psychologicalMechanisms: [
      'Crab Mentality (Tall Poppy Syndrome): The subconscious urge to pull down or criticize peers who achieve visibility, driven by acute feelings of personal inadequacy.',
      'Zero-Sum Cognitive Bias: Believing that another person’s victory automatically reduces the available opportunity pool for oneself.',
      'Extrinsic Motivation Overdrive: Pursuing goals entirely for external accolades and social comparison, leading to rapid burnout upon achieving the milestone.',
    ],
    academicResearch: [
      {
        institution: 'Indian Institute of Management Bangalore (IIMB)',
        citation: 'Research on Cooperative vs. Competitive Performance in Indian Engineering Graduates (2023)',
        finding: 'Graduates trained exclusively in hyper-competitive grading systems struggled significantly with cross-functional teamwork, exhibiting 41% higher interpersonal friction in corporate research labs.',
      },
      {
        institution: 'Stanford University & National Bureau of Economic Research (NBER)',
        citation: 'High-Stakes Testing & Mental Well-Being in Developing Economies',
        finding: 'Standardized examinations with single-digit acceptance rates create prolonged cortisol elevation in adolescents, impairing creative lateral thinking.',
      },
    ],
    verifiedEvidence: [
      {
        metric: 'NEET-UG 2024 Aspirants vs. Available Government Medical Seats',
        value: '2.4 Million candidates for ~56,000 Govt MBBS seats (<2.3%)',
        source: 'National Testing Agency (NTA)',
        year: '2024',
      },
      {
        metric: 'Engineering Graduates Reporting Severe "Imposter Syndrome"',
        value: '58.2% in survey of 12,000 tech students',
        source: 'Aspiring Minds / Wheebox National Employability Report',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'The "1 Crore CTC" Myth vs. Reality of Take-Home Compensation',
      context: 'Every campus placement season, colleges and students plaster social media with astronomical salary figures, triggering massive depression and feelings of worthlessness among 99% of peers.',
      impact: 'Investigation reveals that 1-Crore CTC packages frequently consist of deferred equity vesting over 4 years with high relocation expenses in Silicon Valley, yielding actual monthly take-home stipends similar to domestic roles, yet the social psychological damage on the student cohort is immense.',
    },
    consequences: {
      shortTerm: [
        'Reluctance to share study notes, code repositories, or project insights with classmates.',
        'Severe sleep disruption, panic before mock examinations, and psychosomatic illness.',
        'Inability to celebrate a close friend’s genuine breakthrough or success.',
      ],
      longTerm: [
        'Dysfunctional corporate and scientific teams unable to engage in open knowledge exchange.',
        'Perpetual dissatisfaction: reaching senior leadership positions yet continuing to measure self-worth by peer salaries.',
        'Stifled national innovation: young minds choose "safe" high-paying maintenance roles rather than founding disruptive R&D ventures.',
      ],
    },
    perspectives: {
      youth:
        '"From kindergarten we are taught that if we do not rank first or get a high CTC, we are disposable nobodies in this massive population."',
      parent:
        '"In India, there are 10,000 applicants for every clerk or engineer post. If our child is not relentlessly competitive, how will they survive the economic crush?"',
      societal:
        'The monumental challenges facing humanity—climate change, energy transition, pandemics, AI governance—cannot be solved by lone gladiators. They require empathetic, interdisciplinary collaboration.',
    },
    solutions: [
      {
        title: 'Project-Based Collaborative Assessment',
        action: 'Transition 40% of college evaluation from closed-book ranking tests to collective capstone projects evaluated on team coordination and social utility.',
        targetGroup: 'Universities & UGC',
      },
      {
        title: 'Salary Transparency & Realistic Career Literacy',
        action: 'Ban misleading placement advertising by institutions that highlight isolated outlier CTC packages to lure naive applicants.',
        targetGroup: 'Ministry of Education & ASCI',
      },
      {
        title: 'Positive-Sum Mindset Cultivation',
        action: 'Active practice of mentoring juniors and celebrating peer victories as milestones for the collective community.',
        targetGroup: 'Youth & Student Unions',
      },
    ],
    references: [
      {
        title: 'All India Survey on Higher Education (AISHE)',
        source: 'Ministry of Education, Government of India',
        url: 'https://aishe.gov.in/',
      },
      {
        title: 'National Employability Report for Engineers',
        source: 'Wheebox & AICTE',
        url: 'https://wheebox.com/india-skills-report.htm',
      },
    ],
  },
  {
    id: 'threat-5',
    number: '05',
    title: 'Addictions & Unhealthy Habits',
    tagline: 'Problematic Gaming, Substance Misuse, Nicotine Trends & Sleep Disruption',
    iconName: 'ShieldAlert',
    summary:
      'Coping with unaddressed emotional strain, loneliness, and academic stress often leads youth into behavioral and chemical dependencies. From compulsive online gambling disguised as skill gaming, to vaping, unregulated energy drinks, and inverted sleep schedules, unhealthy coping habits pose serious risks to long-term vitality.',
    rootCauses: [
      'Self-medication of undiagnosed anxiety, ADHD, and depression in an environment where seeking therapy remains stigmatized.',
      'Aggressive marketing by real-money gaming apps and fantasy sports platforms using celebrity cricket ambassadors.',
      'Accessibility and glamorization of flavored e-cigarettes, vapes, and hookah in urban college circles.',
      'Normalized culture of all-nighters fueled by excessive caffeine and energy drinks during exam cramming.',
    ],
    psychologicalMechanisms: [
      'Operant Conditioning (Skinnerian Schedules): Real-money gaming apps utilize variable ratio reward mechanisms identical to casino slot machines.',
      'Escapism & Emotional Numbing: Engaging in 12-hour continuous gaming or binge streaming to avoid confronting overwhelming academic or familial reality.',
      'Circadian Rhythm Disruption: Exposure to blue light past midnight suppresses pineal melatonin secretion, disrupting metabolic recovery and emotional stability.',
    ],
    academicResearch: [
      {
        institution: 'Service for Healthy Use of Technology (SHUT Clinic, NIMHANS Bengaluru)',
        citation: 'Clinical Profiles of Behavioral Addictions in Indian Adolescents (2023)',
        finding: 'Over 85% of youth presenting with compulsive digital gaming or gambling were using the medium as an escapist mechanism for underlying severe academic or familial stress.',
      },
      {
        institution: 'Indian Council of Medical Research (ICMR)',
        citation: 'White Paper on Electronic Nicotine Delivery Systems (ENDS) & Youth Health',
        finding: 'Confirmed that adolescent nicotine exposure via e-cigarettes impairs neural development in prefrontal cortical circuits responsible for impulse control.',
      },
    ],
    verifiedEvidence: [
      {
        metric: 'Youth (18–25) Engaging in Real-Money Online Gaming',
        value: '42.6% of active smartphone gamers',
        source: 'NITI Aayog Discussion Paper on Online Fantasy Sports & TRAI',
        year: '2023',
      },
      {
        metric: 'Tobacco & Nicotine Product Trial among College Students',
        value: '28.1% of surveyed urban undergraduates',
        source: 'Global Youth Tobacco Survey (GYTS-4) / MoHFW',
        year: '2022',
      },
    ],
    realWorldExample: {
      title: 'The Real-Money Gaming & Micro-Loan Trap',
      context: 'College students across Maharashtra, Tamil Nadu, and UP were enticed by online fantasy sports and rapid-betting apps promising instant cash from ₹50 entry fees.',
      impact: 'Chasing losses, students tapped into instant digital lending apps with predatory interest rates, leading to acute financial intimidation, suicide attempts, and severe mental health crises before state regulations intervened.',
    },
    consequences: {
      shortTerm: [
        'Erratic sleep schedules, metabolic sluggishness, and chronic morning headaches.',
        'Uncontrolled financial drain on monthly student allowances and reliance on micro-debt.',
        'Sudden plummet in academic attendance, leading to course detentions.',
      ],
      longTerm: [
        'Permanent neurochemical changes predisposing individuals to lifelong addictive vulnerabilities.',
        'Early onset of lifestyle disorders (hypertension, insulin resistance, chronic sleep apnea).',
        'Criminalization or legal complications arising from illicit betting or substance possession.',
      ],
    },
    perspectives: {
      youth:
        '"Gaming is the only space where we have agency, community, and excitement without someone judging our marks. It feels like our only escape from constant pressure."',
      parent:
        '"We see our children become angry, secretive, and physically weak. When we try to talk to them, they shout and claim we are destroying their privacy."',
      societal:
        'A public health issue should never be treated purely as a moral failure. Young people caught in addiction require empathetic medical support, non-judgmental counseling, and strong state regulation of predatory gambling firms.',
    },
    solutions: [
      {
        title: 'Stringent Regulatory Enforcement on Real-Money Gaming',
        action: 'Strict enforcement of Central Consumer Protection Authority guidelines banning surrogate ads and dark patterns in youth-targeted gaming apps.',
        targetGroup: 'Government & Law Enforcement',
      },
      {
        title: 'Institutional Sleep Hygiene & Health Baselines',
        action: 'Campus-wide wellness programs promoting 7–8 hours of consistent sleep, sports participation, and balanced nutrition over quick stimulants.',
        targetGroup: 'Universities & Hostels',
      },
      {
        title: 'Stigma-Free De-addiction & Counseling Centers',
        action: 'Establish confidential peer-support and professional counseling desks in every higher education campus across India.',
        targetGroup: 'Health Ministry & Colleges',
      },
    ],
    references: [
      {
        title: 'Global Youth Tobacco Survey (GYTS-4) India',
        source: 'Ministry of Health and Family Welfare, Government of India',
        url: 'https://mohfw.gov.in/',
      },
      {
        title: 'NIMHANS SHUT Clinic Clinical Guidelines on Digital Dependency',
        source: 'NIMHANS',
        url: 'https://nimhans.ac.in/service-for-healthy-use-of-technology-shut-clinic/',
      },
    ],
  },
  {
    id: 'threat-6',
    number: '06',
    title: 'Ego, Domination & Misunderstanding Freedom',
    tagline: 'Arrogance vs. Confidence, Rebellious Posturing & The Rejection of Accountability',
    iconName: 'Compass',
    summary:
      'A dangerous cultural distortion has emerged where arrogance is mistaken for self-confidence, abusive speech is celebrated as "unfiltered authenticity," and rejecting all guidance is equated with independence. True freedom without social responsibility degrades into destructive narcissism and civic apathy.',
    rootCauses: [
      'Glorification of belligerent, anti-social "alpha" protagonists in popular mainstream cinema and viral reels.',
      'Misinterpretation of individual autonomy: viewing any respectful deference to elders, teachers, or civic laws as a sign of weakness.',
      'Social media algorithms that reward conflict, outrage, and aggressive "roasting" over nuanced dialogue.',
      'Absence of civic education and emotional intelligence (EQ) training in modern school curricula.',
    ],
    psychologicalMechanisms: [
      'Narcissistic Reactance: Experiencing any constructive critique or disagreement as an existential threat to one’s fragile self-image, triggering aggressive defensive attacks.',
      'Dunning-Kruger Effect: Overestimating one’s life wisdom and knowledge after watching a few 60-second summary videos, dismissing decades of professional expertise.',
      'False Dichotomy of Rebellion: Failing to distinguish between constructive rebellion against genuine social evils (caste discrimination, dowry, corruption) and childish defiance against basic responsibility.',
    ],
    academicResearch: [
      {
        institution: 'Centre for the Study of Developing Societies (CSDS)',
        citation: 'Youth, Democracy & Civic Engagement in India (2022)',
        finding: 'Noted a 29% rise among college youth who associated assertive leadership with uncompromising dominance and intolerance of dissenting viewpoints.',
      },
      {
        institution: 'University of Delhi (Department of Psychology)',
        citation: 'Emotional Intelligence, Narcissism & Conflict Styles in Urban Indian Youth (2023)',
        finding: 'Young adults with high self-reported ego scores exhibited significantly higher rates of career derailment during entry-level internships due to inability to accept supervisor feedback.',
      },
    ],
    verifiedEvidence: [
      {
        metric: 'Employers Citing "Lack of Receptivity to Feedback" in Fresh Graduates',
        value: '52.4% of surveyed HR leaders',
        source: 'CII (Confederation of Indian Industry) National HR Survey',
        year: '2023',
      },
      {
        metric: 'Cyber-Bullying & Online Aggression Perpetrated by Young Adults',
        value: '37.8% admitted to targeted trolling',
        source: 'Indian Cyber Crime Coordination Centre (I4C) Awareness Study',
        year: '2023',
      },
    ],
    realWorldExample: {
      title: 'The "Sigma Male" Phenomenon & Workplace Disconnect',
      context: 'Young graduates entering corporate and startup teams refusing to collaborate with team members, openly insulting managers on professional networks, and viewing workplace cooperation as "subservience."',
      impact: 'Immediate contract terminations, blacklisting from industry networks, and severe shock when young professionals realize internet meme templates do not translate to real-world career longevity.',
    },
    consequences: {
      shortTerm: [
        'Frequent toxic conflicts with parents, professors, and peer group members.',
        'Loss of valuable internships and job offers due to arrogant interview behavior.',
        'Inability to absorb genuine constructive feedback and learn from inevitable mistakes.',
      ],
      longTerm: [
        'Chronic personal loneliness caused by burning bridges with colleagues and loved ones.',
        'Stagnation of intellectual and emotional growth behind an armored shell of defensiveness.',
        'A fractured, hyper-individualistic society incapable of unified civic action or national progress.',
      ],
    },
    perspectives: {
      youth:
        '"We refuse to be docile, obedient conformists like past generations. We have our own voice, our own values, and we will not bow down to anyone’s outdated rules."',
      parent:
        '"We do not expect blind worship, but there is a difference between having self-respect and treating everyone with disdain. Basic humility and gratitude are not weaknesses."',
      societal:
        'Constructive rebellion has transformed our world for the better. But rebellion without self-discipline or empathy is simply petulance. A nation’s greatness is built on responsible strength, not loud arrogance.',
    },
    solutions: [
      {
        title: 'Emotional Intelligence (EQ) & Empathy Curriculum',
        action: 'Mandate experiential modules in school and college that teach active listening, conflict de-escalation, and receiving criticism gracefully.',
        targetGroup: 'Education System',
      },
      {
        title: 'Civic Service & Community Volunteering',
        action: 'Require every college student to complete 60 hours of direct community service (slum literacy, elderly care, ecological restoration) to build humble grounding.',
        targetGroup: 'Youth & NSS/NCC',
      },
      {
        title: 'Distinguishing True Strength from Arrogance',
        action: 'Highlighting cultural and global icons (e.g., Dr. A.P.J. Abdul Kalam, Ratan Tata, Homi Bhabha) who embodied supreme excellence paired with profound humility.',
        targetGroup: 'Media & Mentors',
      },
    ],
    references: [
      {
        title: 'Ministry of Youth Affairs & Sports National Youth Policy Draft',
        source: 'Government of India',
        url: 'https://yas.nic.in/',
      },
      {
        title: 'National Service Scheme (NSS) Civic Impact Framework',
        source: 'Ministry of Youth Affairs',
        url: 'https://nss.gov.in/',
      },
    ],
  },
];
