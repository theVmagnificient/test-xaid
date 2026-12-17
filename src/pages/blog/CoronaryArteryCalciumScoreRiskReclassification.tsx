import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const CoronaryArteryCalciumScoreRiskReclassification = () => {
  const post = {
    title: 'Experts Are Disputing What a Coronary Artery Calcium Score Actually Changes',
    dateIso: '2026-12-17',
    date: 'December 17, 2026',
    category: 'Clinical Evidence',
    readingTime: 8,
    description: 'A JAMA letter exchange disputes how much a coronary artery calcium score should reclassify cardiovascular risk, and what that means for CT reporting.',
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Coronary Artery Calcium Score Debate Explained | xAID</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href="https://xaid.ai/blog/coronary-artery-calcium-score-risk-reclassification/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Coronary Artery Calcium Score Debate Explained | xAID" />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content="https://xaid.ai/blog/coronary-artery-calcium-score-risk-reclassification" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Coronary Artery Calcium Score Debate Explained | xAID" />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/coronary-artery-calcium-score-risk-reclassification" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/coronary-artery-calcium-score-risk-reclassification",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "coronary artery calcium score, CAC risk reclassification, PREVENT equations, coronary calcium reporting, structured CT reporting"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did the new JAMA study find about adding a coronary artery calcium score to the PREVENT equations?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In a MESA cohort analysis of 6,098 adults published in JAMA (August 2026), adding the coronary artery calcium (CAC) score to the AHA's PREVENT-ASCVD equations improved the C-statistic by only 0.02 (95% CI, 0.01-0.03) across the full group, with a categorical net reclassification improvement of 0.095. The authors concluded CAC only modestly improved, and in some groups did not change, model discrimination."
              }
            },
            {
              "@type": "Question",
              "name": "Why are experts challenging the study's conclusion about limited CAC value?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In a December 2026 JAMA letter, Arthur Agatston and colleagues argued the study conflated two different things: how often CAC flips a patient into a new risk category (reclassification) and how much prognostic information CAC carries. They noted that within the study's own borderline-risk group, 10-year event rates still ranged from 1.9% with a CAC of zero to 14.3% with a CAC of 300 or higher, even when PREVENT risk categories didn't change."
              }
            },
            {
              "@type": "Question",
              "name": "How did the original study authors respond?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In their reply, Nilay Shah, Philip Greenland, and Sadiya Khan agreed both observations can be true at once: CAC did not meaningfully change discrimination across all adults, but it did drive substantial reclassification specifically among people at borderline or intermediate PREVENT risk, where clinicians are most likely to order it to help decide on statin therapy."
              }
            },
            {
              "@type": "Question",
              "name": "What does the CAC reclassification debate mean for how radiologists report incidental calcium on CT?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The same distinction applies outside dedicated cardiac scans. The 2016 SCCT/STR guideline already calls for every noncontrast chest CT to carry a reported coronary calcium estimate, usually a visual none/mild/moderate/severe score. The JAMA exchange reinforces why that number needs to be reported precisely and consistently, not folded into a single risk category, since granular detail can carry prognostic signal even when it doesn't change a risk label."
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
              Experts are disputing what a coronary artery calcium score actually changes<br />
              <span className="text-white/60">What the reclassification fight means for CT reporting</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A new analysis said adding a coronary artery calcium score to the latest heart-risk equations barely moves the needle. A group of cardiologists says that conclusion mixes up two different questions — and the data underneath both sides' arguments has implications well beyond the cardiology clinic.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '6,098', label: 'MESA participants analyzed', sub: 'ages 45-79, no baseline ASCVD' },
            { stat: '+0.02', label: 'C-statistic gain from CAC', sub: '95% CI 0.01-0.03, full cohort' },
            { stat: '1.9%→14.3%', label: 'Event-rate spread by CAC score', sub: 'within borderline-risk group' },
            { stat: 'Dec 2026', label: 'JAMA letter exchange', sub: 'Agatston et al. vs. Shah et al.' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the underlying study found
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The debate traces back to a cohort analysis published in <a href="https://doi.org/10.1001/jama.2026.13233" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2"><em>JAMA</em></a> in August 2026. Using data from the Multi-Ethnic Study of Atherosclerosis (MESA), Huang and colleagues tested what happens when a coronary artery calcium (CAC) score is added to the American Heart Association's newer PREVENT-ASCVD risk equations — the calculator that <a href="https://www.heart.org/en/news/2023/11/10/new-tool-brings-big-changes-to-cardiovascular-disease-predictions" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">replaced the older pooled cohort equations</a> in 2023 and dropped race as a variable.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The analysis followed 6,098 adults aged 45 to 79 with no baseline atherosclerotic cardiovascular disease (ASCVD) for ten years; 366 of them, about 6%, had an ASCVD event. Adding CAC to the PREVENT equations improved the model's C-statistic — a measure of how well it discriminates who will and won't have an event — by just 0.02 (95% CI, 0.01-0.03) across the full cohort. The categorical net reclassification improvement, a measure of how often people moved between risk categories, was 0.095 (95% CI, 0.053-0.137).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The authors' own framing was blunt: adding the CAC score "only modestly improved and, in some groups, did not change" how well the model told high-risk and low-risk patients apart — a caution against leaning on CAC too heavily as a universal add-on. The exchange also drew subsequent clinical-press coverage, including from <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/experts-challenge-recent-commentary-cac-risk-reclassification" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The pushback: reclassification isn't the same as prognosis
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                In a <a href="https://doi.org/10.1001/jama.2026.23303" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">December 2026 letter to JAMA</a>, Arthur Agatston, Morteza Naghavi, and Kim Williams — whose names are attached to some of the foundational CAC scoring and screening literature — called the MESA analysis "an important evaluation" but pushed back hard on one conclusion. Their argument: the finding that CAC provides little reclassification below a PREVENT risk of 3% "should not be interpreted as evidence that CAC carries little prognostic information in this group."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Their point rests on numbers drawn from the original study itself. Within the borderline-risk group, 10-year ASCVD event rates ranged from 1.9% in people with a CAC of zero, to 3.9% with CAC between 1 and 99, to 7.4% with CAC between 100 and 299, up to 14.3% with CAC of 300 or higher. That's roughly a seven-fold spread in actual event rates sitting inside a single PREVENT risk band — meaning the calcium score is still separating genuinely different risk, even in cases where it doesn't flip someone into a different category on paper.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Event rate by CAC score, within the borderline-risk group
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                This is the table at the center of the disagreement — the same reclassification data both sides cite, read two different ways:
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b-2 border-[#0D0D0D]">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">CAC score</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">10-year ASCVD event rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['0', '1.9%'],
                      ['1–99', '3.9%'],
                      ['100–299', '7.4%'],
                      ['≥300', '14.3%'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-200">
                        <td className="py-3 pr-4 text-[#444] font-light">{row[0]}</td>
                        <td className="py-3 pr-4 text-[#444] font-light">{row[1]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                All four rows are, by the original study's own categorization, "borderline risk" on PREVENT. The underlying JAMA study treats that as a modest reclassification story; the <a href="https://doi.org/10.1001/jama.2026.23303" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Agatston letter</a> reads the same spread as proof the number itself still matters, independent of which box it lands in.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The reply: both things can be true
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The original authors, in their own <a href="https://doi.org/10.1001/jama.2026.23307" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reply</a>, didn't walk back their numbers. Nilay Shah, Philip Greenland, and Sadiya Khan — Khan is also the lead developer of the <a href="https://www.heart.org/en/news/2023/11/10/new-tool-brings-big-changes-to-cardiovascular-disease-predictions" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">PREVENT equations themselves</a> — confirmed that CAC did not meaningfully change discrimination when measured across all adults in the cohort, but that substantial reclassification occurred specifically among people at borderline or intermediate PREVENT risk. They argued their conclusion (limited value across the whole population) and the commenters' observation (event rates vary by CAC burden within any one risk band) aren't actually in conflict — they're describing different slices of the same dataset.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why a cardiology letter exchange matters for CT reporting
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                CAC is not only measured on dedicated cardiac-gated scans. The <a href="https://doi.org/10.1016/j.jcct.2016.11.003" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">2016 SCCT/STR guideline</a> already recommends that coronary calcium be assessed and reported on every noncontrast chest CT — including scans ordered for lung cancer screening or an unrelated complaint — typically using a visual ordinal score of none, mild, moderate, or severe. That makes CAC one of the most common quantitative incidental findings in CT, reported by radiologists who never see the PREVENT risk conversation happening in a cardiology clinic.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The JAMA exchange is a reminder of what gets lost when a quantitative measurement gets compressed into a category. "Mild coronary calcification" and "severe coronary calcification" are both compatible with a wide range of true scores, and — per the same data both letters are arguing over — a wide range of true 10-year event rates. A report that captures the actual number, or at minimum a consistent ordinal score applied the same way every time, preserves exactly the signal this debate says still carries prognostic weight even when it wouldn't move someone into a new risk tier. A report that only records a qualitative impression doesn't.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where structured, quantitative reporting — and xAID — fit
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This is a case study in a broader pattern: the evidentiary value of a CT finding often lives in the number, not the label, and manual reporting under time pressure tends to collapse numbers into labels. Foundation-model CT reporting is built to do the opposite — producing a structured, <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="text-xaid-blue-strong underline underline-offset-2">consistent quantitative draft</Link> for findings like coronary calcium on every eligible study, not just the ones a radiologist remembers to score by hand. xAID's in-house radiologist reviews every preliminary before it reaches the client's reading radiologist, who signs the final — ready-to-sign, not a replacement for that judgment.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What did the new JAMA study find about adding a coronary artery calcium score to the PREVENT equations?',
                    a: "In a MESA cohort analysis of 6,098 adults published in JAMA (August 2026), adding the coronary artery calcium (CAC) score to the AHA's PREVENT-ASCVD equations improved the C-statistic by only 0.02 (95% CI, 0.01-0.03) across the full group, with a categorical net reclassification improvement of 0.095. The authors concluded CAC only modestly improved, and in some groups did not change, model discrimination.",
                  },
                  {
                    q: "Why are experts challenging the study's conclusion about limited CAC value?",
                    a: "In a December 2026 JAMA letter, Arthur Agatston and colleagues argued the study conflated two different things: how often CAC flips a patient into a new risk category (reclassification) and how much prognostic information CAC carries. They noted that within the study's own borderline-risk group, 10-year event rates still ranged from 1.9% with a CAC of zero to 14.3% with a CAC of 300 or higher, even when PREVENT risk categories didn't change.",
                  },
                  {
                    q: 'How did the original study authors respond?',
                    a: 'In their reply, Nilay Shah, Philip Greenland, and Sadiya Khan agreed both observations can be true at once: CAC did not meaningfully change discrimination across all adults, but it did drive substantial reclassification specifically among people at borderline or intermediate PREVENT risk, where clinicians are most likely to order it to help decide on statin therapy.',
                  },
                  {
                    q: 'What does the CAC reclassification debate mean for how radiologists report incidental calcium on CT?',
                    a: "The same distinction applies outside dedicated cardiac scans. The 2016 SCCT/STR guideline already calls for every noncontrast chest CT to carry a reported coronary calcium estimate, usually a visual none/mild/moderate/severe score. The JAMA exchange reinforces why that number needs to be reported precisely and consistently, not folded into a single risk category, since granular detail can carry prognostic signal even when it doesn't change a risk label.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: Huang X, et al. "Predictive Utility of Coronary Artery Calcium Score Added to the PREVENT Atherosclerotic Cardiovascular Disease Equations," <em>JAMA</em> 2026;336(13):1126-1134, <a href="https://doi.org/10.1001/jama.2026.13233" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1001/jama.2026.13233</a>; Agatston A, Naghavi M, Williams K. "Coronary Artery Calcium Score Added to the PREVENT-ASCVD Equations," <em>JAMA</em> (2026), <a href="https://doi.org/10.1001/jama.2026.23303" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1001/jama.2026.23303</a>; Shah NS, Greenland P, Khan SS. Reply, <em>JAMA</em> (2026), <a href="https://doi.org/10.1001/jama.2026.23307" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1001/jama.2026.23307</a>; 2016 SCCT/STR guideline, <em>Journal of Cardiovascular Computed Tomography</em>, <a href="https://doi.org/10.1016/j.jcct.2016.11.003" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1016/j.jcct.2016.11.003</a>; as reported by <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/experts-challenge-recent-commentary-cac-risk-reclassification" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Quantitative findings deserve a quantitative report"
          sub="See how foundation-model CT reporting captures structured findings like coronary calcium on every eligible study. Try it on 5 free studies."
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
              <Link to="/blog/coronary-ct-angiography-ai-incidental-finding/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Coronary CT Angiography AI Found a Problem Nobody Ordered the Scan to Find</div>
              </Link>
              <Link to="/blog/radiology-report-language-precision/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Patient Safety &amp; QA</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Why the Words Radiologists Use Can Delay Care</div>
              </Link>
              <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">AI Technology</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Foundation Models vs Narrow AI in Radiology</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CoronaryArteryCalciumScoreRiskReclassification;
