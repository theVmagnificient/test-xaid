import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const AdvancedPracticeProviderLungScreeningOrders = () => {
  const post = {
    title: 'Non-Physicians Now Order 1 in 5 Lung Screening CTs — What It Means for Reporting',
    dateIso: '2026-12-20',
    date: 'December 20, 2026',
    category: 'Clinical Evidence',
    readingTime: 7,
    description: "A new JACR study of 294,000+ Medicare lung screening exams finds advanced practice providers now order 22.3% of them, up from 10.8% a decade ago. More ordering entry points means more referral patterns a reading queue has to absorb without slowing down.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Advanced Practice Provider Lung Screening CT Orders | xAID</title>
        <meta name="description" content="A JACR study of 294,000+ Medicare LDCT screens finds advanced practice providers order 22.3% of lung screening CTs, up from 10.8%. What it means for reporting." />
        <link rel="canonical" href="https://xaid.ai/blog/advanced-practice-provider-lung-screening-orders/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Advanced Practice Provider Lung Screening CT Orders | xAID" />
        <meta property="og:description" content="A JACR study of 294,000+ Medicare LDCT screens finds advanced practice providers order 22.3% of lung screening CTs, up from 10.8%. What it means for reporting." />
        <meta property="og:url" content="https://xaid.ai/blog/advanced-practice-provider-lung-screening-orders" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Advanced Practice Provider Lung Screening CT Orders | xAID" />
        <meta name="twitter:description" content="A JACR study of 294,000+ Medicare LDCT screens finds advanced practice providers order 22.3% of lung screening CTs, up from 10.8%. What it means for reporting." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/advanced-practice-provider-lung-screening-orders" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/advanced-practice-provider-lung-screening-orders",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "advanced practice provider imaging orders, lung cancer screening CT ordering, APP imaging referrals, low-dose CT lung cancer screening, structured radiology reporting"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How many lung cancer screening CT exams do advanced practice providers order?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "According to a study published in the Journal of the American College of Radiology on December 14, 2026, advanced practice providers (nurse practitioners and physician assistants) ordered 22.3% of Medicare low-dose CT lung cancer screening exams in 2021, up from 10.8% in 2015-2016. Across the full 2015-2021 study period, APPs ordered 17.9% of all baseline screens, behind family practitioners (29.3%) and internal medicine physicians (24.8%)."
              }
            },
            {
              "@type": "Question",
              "name": "What data did the study use?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "National Cancer Institute researchers merged the American College of Radiology's Lung Cancer Screening Registry (2015-2021) with Medicare enrollment and claims files, creating a database of 294,236 baseline low-dose CT screens ordered by 72,303 practitioners, identified by National Provider Identifier and categorized by health care taxonomy code."
              }
            },
            {
              "@type": "Question",
              "name": "Why does it matter who orders a lung screening CT, not just a radiologist reading it?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The ordering practitioner is often the one who has to act on the report — managing a Lung-RADS follow-up recommendation, explaining results to the patient, or deciding whether to refer. A growing share of orders now come from advanced practice providers rather than physicians, which raises the stakes for reports that are structured and standardized enough to be acted on directly, without a round of clarifying calls back to the reading radiologist."
              }
            },
            {
              "@type": "Question",
              "name": "What did the study find about screening adherence by ordering specialty?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Patients whose scans were ordered by pulmonologists or critical care medicine physicians had higher observed adherence to subsequent annual screening than patients ordered by other specialties. The authors suggested this may reflect more frequent clinical touchpoints with these patients, who also had the highest rates of COPD and heart disease."
              }
            }
          ]
        })}</script>
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">

        {/* Header */}
        <section className="pt-32 md:pt-40 pb-10">
          <div className="container-xaid max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Link to="/blog/" className="text-white/60 hover:text-white/60 text-[15px] font-light transition-colors">← Blog</Link>
              <span className="bg-xaid-blue/20 text-xaid-blue text-xs font-medium px-3 py-1 rounded-full">
                Clinical Evidence
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              Non-physicians now order 1 in 5 lung screening CTs.<br />
              <span className="text-white/60">What that means for the reading queue</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A new study of Medicare claims shows advanced practice providers more than doubled their share of lung cancer screening CT orders in six years. More ordering entry points means more referral patterns a reporting workflow has to absorb — and more non-radiologist readers who need an answer, not a conversation.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '22.3%', label: 'Of 2021 screens ordered by APPs', sub: 'up from 10.8% in 2015–2016' },
            { stat: '294,236', label: 'Baseline LDCT screens studied', sub: '2015–2021 Medicare claims' },
            { stat: '72,303', label: 'Ordering practitioners identified', sub: 'by National Provider Identifier' },
            { stat: '17.9%', label: 'APP share across the full period', sub: 'vs 29.3% family practice' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the study found
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Researchers from the National Cancer Institute, led by Paul F. Pinsky, PhD, merged the American College of Radiology's <a href="https://www.jacr.org/article/S1546-1440(26)00605-8/fulltext" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Lung Cancer Screening Registry</a> data for 2015–2021 with Medicare enrollment and claims files, publishing the results December 14, 2026 in the <em>Journal of the American College of Radiology</em>. The resulting database tracked <strong>294,236</strong> baseline low-dose CT (LDCT) screening exams ordered by <strong>72,303</strong> distinct practitioners, each identified by National Provider Identifier and classified into one of five ordering-practitioner categories: family practice, internal medicine, pulmonology/critical care medicine (PCCM), advanced practice provider (APP), or other specialty.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Across the full study period, family practitioners ordered the largest share of screens (<strong>29.3%</strong>), followed by internal medicine physicians (<strong>24.8%</strong>), APPs — nurse practitioners and physician assistants — at <strong>17.9%</strong>, PCCM physicians at <strong>12.7%</strong>, and other specialties at <strong>12.3%</strong>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The trend line is the headline, though: the APP share of orders <strong>more than doubled</strong> over the study window, from <strong>10.8%</strong> of screens in 2015–2016 to <strong>22.3%</strong> in 2021. By the end of the study period, roughly one in five lung screening CTs in Medicare was being ordered by a non-physician.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Who orders which patients
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The study also looked at patient characteristics by ordering category. Patients whose screens were ordered by pulmonology or critical-care physicians had the highest rates of COPD and heart disease and the highest average pack-years of smoking history, but the lowest rate of current smoking. The authors noted that this group also showed higher observed adherence to subsequent annual screening than patients ordered by other specialties — a pattern they attributed to more frequent clinical contact: pulmonology and critical-care patients with COPD tend to come back for chest imaging more often, creating more "touchpoints" that may reinforce follow-through on the next screening round.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Because APPs weren't tied to a specific supervising specialty in the claims data, the authors couldn't say exactly which clinical settings are driving their growth — only that it's broad-based. "Since nearly a fifth of screens are being ordered by APPs, a proportion expected to grow over time, any efforts to improve uptake, adherence and management of screen detected abnormalities will require active engagement with this increasingly important group," Pinsky and colleagues wrote, as reported by <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/advanced-practice-providers-increasingly-ordering-ct-lung-cancer-screening-exams" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why this is a reporting-capacity story, not just a staffing one
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Most coverage of this study reads it as a workforce trend: advanced practice providers now handle a growing share of primary and pulmonary care, so naturally they order a growing share of the screening exams that flow from those visits. That's accurate, but it understates what it does downstream, on the reading and reporting side.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                A lung-screening CT report doesn't end when a radiologist signs it. It has to be read, understood, and acted on by whoever ordered the exam — often without a same-day conversation available to resolve ambiguity. A decade ago, that person was overwhelmingly a physician who had trained to interpret a Lung-RADS category and knew exactly what a "4A" versus a "4B" finding meant for next steps. Today, a growing fraction of that audience is a non-physician who may not have the same depth of radiology-specific training, ordering across a wider range of practice settings and acting on the report with less built-in context.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That shift doesn't lower the bar for a lung screening report — it raises it. More entry points into the screening funnel mean more variability in who's on the receiving end of the findings, which makes three things matter more than they did ten years ago:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Structured, standardized language',
                    desc: 'A Lung-RADS category, a clear actionable recommendation, and consistent phrasing across radiologists matter more when a larger share of readers are ordering screening exams without a radiology-specific residency behind them.',
                  },
                  {
                    title: 'Turnaround speed, consistently',
                    desc: 'A non-radiologist ordering provider is less likely to have an informal channel to a radiologist for a quick clarifying call. A report that is fast and complete the first time reduces the back-and-forth that would otherwise fall on an already-stretched reading queue.',
                  },
                  {
                    title: 'Comprehensive findings, not just the nodule',
                    desc: 'Lung screening CTs regularly surface incidental findings beyond the primary nodule — coronary calcification, emphysema, vertebral bone density signals. A referral source less steeped in radiology is less likely to catch an under-described incidental finding than a specialist would.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Ordering-practitioner mix, 2015–2016 vs. 2021
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">Ordering category</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">Full period (2015–2021)</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3">2021 only</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Family practice', '29.3%', '—'],
                      ['Internal medicine', '24.8%', '—'],
                      ['Advanced practice providers', '17.9%', '22.3%'],
                      ['Pulmonology / critical care', '12.7%', '—'],
                      ['Other specialties', '12.3%', '—'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        <td className="text-[#444] text-[15px] font-light py-3 pr-4">{row[0]}</td>
                        <td className="text-[#444] text-[15px] font-light py-3 pr-4">{row[1]}</td>
                        <td className="text-[#444] text-[15px] font-light py-3">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-3">
                  Figures from <a href="https://doi.org/10.1016/j.jacr.2026.12.004" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Pinsky et al., JACR (2026)</a>. The 2015–2016 APP figure was 10.8%; only the 2021 endpoint (22.3%) was reported for that category's year-over-year trend.
                </p>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This is exactly the kind of reporting-side pressure that <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="text-xaid-blue-strong underline underline-offset-2">structured, whole-volume CT reporting</Link> is built for: every lung screening study gets a complete, consistently formatted report — Lung-RADS category, clear recommendation, and incidental findings captured by default — with xAID's in-house radiologist reviewing every preliminary before it reaches the client's reading radiologist ready-to-sign. As the mix of ordering providers widens, a report that's unambiguous on its own, without requiring a follow-up call to interpret it, is worth more than it was a decade ago.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'How many lung cancer screening CT exams do advanced practice providers order?',
                    a: 'According to a study published in the Journal of the American College of Radiology on December 14, 2026, advanced practice providers (nurse practitioners and physician assistants) ordered 22.3% of Medicare low-dose CT lung cancer screening exams in 2021, up from 10.8% in 2015-2016. Across the full 2015-2021 study period, APPs ordered 17.9% of all baseline screens, behind family practitioners (29.3%) and internal medicine physicians (24.8%).',
                  },
                  {
                    q: 'What data did the study use?',
                    a: "National Cancer Institute researchers merged the American College of Radiology's Lung Cancer Screening Registry (2015-2021) with Medicare enrollment and claims files, creating a database of 294,236 baseline low-dose CT screens ordered by 72,303 practitioners, identified by National Provider Identifier and categorized by health care taxonomy code.",
                  },
                  {
                    q: 'Why does it matter who orders a lung screening CT, not just a radiologist reading it?',
                    a: 'The ordering practitioner is often the one who has to act on the report — managing a Lung-RADS follow-up recommendation, explaining results to the patient, or deciding whether to refer. A growing share of orders now come from advanced practice providers rather than physicians, which raises the stakes for reports that are structured and standardized enough to be acted on directly, without a round of clarifying calls back to the reading radiologist.',
                  },
                  {
                    q: 'What did the study find about screening adherence by ordering specialty?',
                    a: 'Patients whose scans were ordered by pulmonologists or critical care medicine physicians had higher observed adherence to subsequent annual screening than patients ordered by other specialties. The authors suggested this may reflect more frequent clinical touchpoints with these patients, who also had the highest rates of COPD and heart disease.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: Pinsky PF, Kazerooni EA, Osarogiagbon RU, et al. "Characteristics of Practitioners Ordering Lung Cancer Screening Exams for Medicare Enrollees." <em>Journal of the American College of Radiology</em>, December 14, 2026. <a href="https://doi.org/10.1016/j.jacr.2026.12.004" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1016/j.jacr.2026.12.004</a>. Coverage: <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/advanced-practice-providers-increasingly-ordering-ct-lung-cancer-screening-exams" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="More referral sources. One consistent report."
          sub="xAID drafts a complete, structured report on every CT study — in-house radiologist-reviewed on every preliminary, ready-to-sign for your reading radiologist. Try it on 5 free studies."
          primaryLabel="Request free pilot"
          primaryTo="/#contact-us"
          secondaryLabel="See how it works"
          secondaryTo="/how-ai-ct-reporting-works/"
        />

        {/* Related */}
        <section className="section-padding">
          <div className="container-xaid max-w-3xl mx-auto">
            <h2 className="text-xl font-normal text-white mb-6">Related</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/blog/lung-cancer-screening-ct-criteria/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Simpler Lung Screening Criteria Could Capture More Patients</div>
              </Link>
              <Link to="/blog/lung-cancer-screening-eligibility-ehr-ai/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">AI Technology</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Lung Cancer Screening Eligibility Is Hiding in the EHR</div>
              </Link>
              <Link to="/blog/incidental-lung-nodule-malignancy-risk-ai/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">AI Malignancy Risk Models for Incidental Lung Nodules</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AdvancedPracticeProviderLungScreeningOrders;
