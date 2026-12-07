import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize Gemini Client only if valid key present
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey.length > 10) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Grounded knowledge context from official verified sources for India's youth
const VERIFIED_KNOWLEDGE_CONTEXT = `
You are YOUTH360 Intelligence, an evidence-based research assistant dedicated to Indian youth demographics, systemic challenges, and development opportunities.
Central Philosophy: "A young population is India's advantage. A responsible young generation will be India's achievement."

Key Verified Facts and Statistics:
1. Demographics:
   - MoSPI Youth in India (2022/2024): Population aged 15-29 is ~371 million (27.2% of total population).
   - 15-24 age group: ~254 million (world's largest cohort).
   - Working age (15-64): 68.4% of total population (>950 million).
   - Median age of India: 28.7 years (vs. China 39.0, USA 38.5, Japan 48.6).
   - Demographic dividend window: peaking between 2030-2036, dependency ratio reaches historic low around 2031, window open until ~2045-2050.
2. Economics & Employment:
   - PLFS (Periodic Labour Force Survey) 2023-24: Youth (15-29) Labour Force Participation Rate (LFPR) rose to 45.4% (urban 41.2%, rural 47.3%).
   - Overall youth unemployment (15-29) dropped from 17.8% (2017-18) to 10.2% (2023-24). Educated youth unemployment remains elevated at 13.4% for graduates.
   - Startups: DPIIT recognizes 140,000+ startups, 110+ unicorns; India is 3rd largest startup ecosystem globally.
3. Threats & Systemic Pressures:
   - Threat 1 (Negative Influence): Social comparison, peer pressure, digital echo chambers. Loss of independent thinking.
   - Threat 2 (Social Media): TRAI 2024 reports >900M internet subscribers. Kantar ICUBE shows avg daily youth screen time 6.5-7.1 hours. WHO/UNICEF note distinction between high recreational use and clinically disordered usage.
   - Threat 3 (Parenting & Academic Pressure): Kota coaching syndrome, entrance exam bottlenecks (JEE Main: 1.4M applicants for ~17k IIT seats; NEET-UG: 2.4M applicants for ~108k MBBS seats - acceptance <2%). NCRB ADSI 2022: Student distress recorded; parental expectations cited as heavy psychological factor.
   - Threat 4 (Toxic Competition): Package flexing (CTC culture), zero-sum comparison vs collaborative problem-solving.
   - Threat 5 (Addictions & Habits): Problematic gaming, vape/nicotine, sleep disruption (circadian rhythm misalignment).
   - Threat 6 (Ego vs Freedom): Confusing arrogance with confidence, rejecting guidance vs constructive rebellion against injustice.
4. Solutions Framework:
   - Youth: Critical thinking, emotional quotient (EQ), digital self-regulation, skill mastery, civic responsibility.
   - Parents: Active listening, validating non-traditional careers, unconditional emotional baseline.
   - Institutions: Hands-on vocational skills, Tele-MANAS mental health integration, cooperative learning.
   - Policy: PMKVY 4.0, National Education Policy (NEP 2020), Atal Innovation Mission, semiconductor & IndiaAI missions.

Instructions for YOUTH360 Intelligence:
- Ground answers strictly in verified research from MoSPI, PLFS, NFHS-5, NCRB, TRAI, WHO, UNICEF, UNFPA, ILO, and peer-reviewed journals.
- If data is unverified or speculative, state this explicitly.
- In "research" mode: provide structured analysis, inline citations like [MoSPI 2024], [PLFS 2023-24], [NIMHANS 2022], methodology context, and explicit distinction between correlation and causation.
- In "simple" mode: provide warm, accessible, empathetic, and actionable guidance for students, young professionals, and parents without jargon.
- Never invent citations or fake URLs.
`;

// AI Assistant endpoint
app.post('/api/research/query', async (req, res) => {
  try {
    const { query, mode = 'research', history = [] } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Valid query parameter is required.' });
    }

    const systemInstruction = `${VERIFIED_KNOWLEDGE_CONTEXT}\n\nCurrent Mode: ${
      mode === 'research'
        ? 'RESEARCH ANALYST MODE (Rigorous, structured, academic citations, statistical context, caveats)'
        : 'SIMPLE EXPLANATION MODE (Conversational, encouraging, clear, empathetic, practical)'
    }`;

    if (ai) {
      try {
        const promptWithContext = `User Question: "${query}"\n\nPlease answer thoroughly according to the guidelines, with relevant verified Indian statistics, root causes, balanced perspectives, and actionable recommendations. Include reference tags where appropriate.`;

        const geminiPromise = ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: promptWithContext,
          config: {
            systemInstruction: systemInstruction,
          },
        });

        // 4.5-second timeout guard to prevent UI stalling
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('AI response timed out, switching to local knowledge engine.')), 4500)
        );

        const response: any = await Promise.race([geminiPromise, timeoutPromise]);
        const reply = response?.text || 'No response generated from analysis model.';
        return res.json({
          reply,
          mode,
          timestamp: new Date().toISOString(),
          source: 'gemini-3.8-flash',
        });
      } catch (geminiError: any) {
        console.warn('Gemini API call timed out or failed, falling back to verified knowledge base:', geminiError?.message || geminiError);
        // Fall back seamlessly to local verified knowledge synthesis
      }
    }

    // Fallback response engine if API key is not yet set or during offline operation
    const fallbackResponse = generateLocalSynthesis(query, mode);
    return res.json({
      reply: fallbackResponse,
      mode,
      timestamp: new Date().toISOString(),
      source: 'youth360-verified-engine',
    });
  } catch (err: any) {
    console.error('Server error handling research query:', err);
    return res.status(500).json({
      error: 'An error occurred while synthesizing research data.',
      details: err?.message,
    });
  }
});

// Deterministic fallback synthesis grounded in official Indian youth data
function generateLocalSynthesis(query: string, mode: string): string {
  const q = query.toLowerCase();

  if (q.includes('demographic') || q.includes('population') || q.includes('window') || q.includes('age')) {
    if (mode === 'simple') {
      return `India is currently at a once-in-a-history golden milestone. 

Over 68% of our people are of working age, and more than 371 million Indians are between 15 and 29 years old [MoSPI 2024]. India's median age is just 28.7 years, making us one of the youngest major nations on Earth.

This "demographic dividend" means we have more people producing, building, and earning than dependents who need care. However, this window peaks around 2030–2036 and closes around 2045. To truly benefit, our youth need modern technical skills, good health, and supportive mentorship.`;
    }
    return `### Demographic Dividend Analysis (MoSPI & UNFPA Grounded Assessment)

1. **Cohort Magnitudes**:
   - **Youth (15–29 years)**: Constitutes 27.2% of India's population (~371.4 million individuals) [Source: MoSPI Youth in India 2024].
   - **Adolescent & Young Youth (15–24 years)**: Approx. 254 million individuals [UNFPA State of World Population Report].
   - **Working-Age Population (15–64 years)**: Reached 68.4% of total population (>950 million) [Census Projections & Economic Survey 2023-24].

2. **Comparative Median Age Matrix**:
   - India: **28.7 years**
   - China: **39.0 years**
   - United States: **38.5 years**
   - Japan: **48.6 years**

3. **Demographic Window Timeline**:
   - India's total dependency ratio dropped from 65.1% in 2001 to under 47% in 2024, projected to hit its historical minimum (~46.2%) around **2031**.
   - The demographic window of opportunity is estimated to remain active until approximately **2045–2050**, after which elderly dependency will gradually increase.

4. **Strategic Caveat**:
   - Demographics alone do not guarantee economic growth. Without high-quality technical education, industry-relevant skilling, and capital investment, a demographic dividend risks turning into demographic stress.`;
  }

  if (q.includes('social media') || q.includes('screen') || q.includes('digital') || q.includes('algorithm')) {
    if (mode === 'simple') {
      return `Social media is neither all good nor all bad—it depends entirely on how we use it.

Research shows that Indian youth spend an average of 6.5 to 7.1 hours on screens daily [TRAI & Kantar 2024]. While it connects people and offers immense educational tools, continuous passive scrolling can trigger social comparison ("everyone else is living a better life"), sleep problems, and reduced attention spans.

The key is intentional usage: using social media to create, learn, and communicate rather than mindlessly seeking validation through likes.`;
    }
    return `### Digital Behaviour & Cognitive Impact Assessment (TRAI, Kantar & WHO)

1. **Empirical Digital Metrics in India**:
   - **Total Active Internet Base**: Exceeds 900 million subscribers [TRAI 2024].
   - **Average Daily Screen Time (Ages 16–25)**: 6.8 hours daily, with 3.2 hours dedicated to video consumption and short-form algorithmic reels [Kantar ICUBE 2024].

2. **Psychological Mechanisms**:
   - **Hyper-Comparison Feedback Loops**: Festinger's Social Comparison Theory accelerated by curated highlight reels, leading to inflated perceptions of peers' material status.
   - **Dopaminergic Intermittent Reinforcement**: Variable ratio reward schedules engineered into push notifications and algorithmic feeds elevate digital dependency.
   - **Cognitive Switching Cost**: Stanford & NIMHANS studies indicate frequent task-switching between notifications degrades deep reading comprehension by up to 28%.

3. **Evidence-Based Nuance**:
   - Public health authorities (WHO 2023, UNICEF 2024) emphasize that high screen time is not synonymous with clinical pathology. Problematic usage is characterized by functional impairment, circadian disruption, and withdrawal agitation, rather than sheer hours alone.`;
  }

  if (q.includes('parent') || q.includes('pressure') || q.includes('career') || q.includes('kota') || q.includes('exam')) {
    return `### Parental Expectations & Academic Pressure Dynamics

1. **Structural Root Causes**:
   - **Acceptance Bottlenecks**: Extreme selection ratios in prestigious examinations (JEE Advanced acceptance rate is ~1.2%; NEET-UG has >2.4 million candidates competing for ~108,000 MBBS seats).
   - **Socio-Economic Security Anxiety**: In developing economies with limited social safety nets, parents view engineering, medicine, and civil services as low-risk pathways to upward intergenerational mobility.

2. **Observed Consequences**:
   - **Kota Coaching Ecosystem**: Over 200,000 aspirants reside in coaching hubs annually. NCRB ADSI and district administration reports document acute emotional isolation, chronic sleep deprivation, and performance anxiety.
   - **Relational Strain**: Youth report feelings of conditional love tied exclusively to academic rank, while parents often report significant financial debt undertaken to finance tuition fees.

3. **Constructive Solutions**:
   - Transitioning from comparison ("Sharma ji ka beta") to baseline emotional validation.
   - Diversification of career literacy (recognizing design, data science, entrepreneurship, and specialized trades).
   - Utilization of government support structures like the **Tele-MANAS (Tele Mental Health Assistance and Networking Across States)** 24/7 toll-free helpline (14416).`;
  }

  if (q.includes('competition') || q.includes('toxic') || q.includes('salary') || q.includes('package')) {
    return `### Toxic Competition vs. Healthy Collaborative Excellence

1. **The 'Package Culture' Syndrome**:
   - Social media amplification of outlier campus placement packages (e.g., "1 Crore CTC" announcements, which often include deferred stock options over 4 years) creates distorted baseline expectations and pervasive imposter syndrome among graduating youth.

2. **Healthy vs. Destructive Competition**:
   - **Destructive (Zero-Sum)**: Driven by fear of inadequacy; viewing peers as obstacles; hoarding knowledge; celebrating others' setbacks.
   - **Constructive (Positive-Sum)**: Benchmarking against personal past performance; sharing resources; team collaboration where collective output exceeds individual capacity.

3. **Empirical Industry Reality**:
   - Modern technology and research problems (AI infrastructure, space robotics, renewable energy) are fundamentally interdisciplinary and require high-trust team collaboration rather than isolated rivalry.`;
  }

  // Default balanced overview
  return `### YOUTH360 Holistic Analysis: Opportunity, Pressure, and Future Potential

- **Demographic Reality**: India holds the world's largest youth cohort with over 371 million people aged 15–29 [MoSPI 2024], representing a generational window for high-value innovation and social transformation.
- **Systemic Challenges**: Intense entrance exam competition, algorithmic digital distractions, generational communication gaps, and societal pressure to project material success.
- **The Core Equation**: A large population provides demographic capacity; developing responsible habits, critical reasoning, and emotional resilience determines whether that capacity converts into national achievement.
- **Recommended Action**: Utilize the YOUTH360 Root Cause Engine and Solution Centre to explore multi-stakeholder interventions for youth, parents, educators, and policy makers.`;
}

// Development server (Vite middleware) or Production static server
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[YOUTH360] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
