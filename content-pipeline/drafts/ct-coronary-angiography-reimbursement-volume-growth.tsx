import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const CtCoronaryAngiographyReimbursementVolumeGrowth = () => {
  const post = {
    title: 'CT Coronary Angiography Volume Is Surging. Is Reporting Ready?',
    dateIso: '2026-12-17',
    date: 'December 17, 2026',
    category: 'Policy & Reimbursement',
    readingTime: 7,
    description: 'CT coronary angiography reimbursement jumped in 2025-2026, and AI plaque analysis got its own CPT code. What the volume surge means for reporting turnaround.',
  };

  return (
    <>
      <Helmet defer={false}>
        <title>CT Coronary Angiography Volume Is Surging | xAID</title>
        <meta name="description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="CT Coronary Angiography Volume Is Surging | xAID" />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content="https://xaid.ai/blog/ct-coronary-angiography-reimbursement-volume-growth" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CT Coronary Angiography Volume Is Surging | xAID" />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/ct-coronary-angiography-reimbursement-volume-growth" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/ct-coronary-angiography-reimbursement-volume-growth",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "ct coronary angiography, CCTA reimbursement, AI coronary plaque analysis, CPT 75577, CT reporting turnaround time"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Why is CT coronary angiography (CCTA) volume growing so quickly?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Three forces are converging: Medicare raised the technical payment for base CCTA codes (75572-75574) by 104% between 2024 and 2025, broader chest-pain guidelines have made CCTA a first-line test for symptomatic patients, and AI coronary plaque quantification received its own permanent CPT code (75577) on January 1, 2026. The Society of Cardiovascular Computed Tomography reported CCTA use rose roughly 200% in the year leading into its 2026 annual meeting."
              }
            },
            {
              "@type": "Question",
              "name": "What changed with Medicare reimbursement for CCTA in 2025 and 2026?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In the 2025 Hospital Outpatient Prospective Payment System final rule, CMS reassigned CCTA codes 75572-75574 from APC 5571 to the higher-paying APC 5572, lifting the technical fee from about $175 to $357 (104%), though the reassignment remains provisional and hospitals must update their chargemasters to keep it. CMS's proposed 2027 OPPS rule includes a further 12% CCTA payment increase."
              }
            },
            {
              "@type": "Question",
              "name": "Is AI coronary plaque analysis now reimbursed separately from the base CCTA scan?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. CPT 75577, effective January 1, 2026, replaced the temporary Category III tracking codes (0623T-0626T) that plaque-quantification software had used since 2022. Six AI plaque-quantification products had FDA clearance by late 2025. Within two quarters of the new code and expanded payer coverage, plaque-analysis claims rose from 1.9% to 7.09% of all CCTA claims, and the number of billing sites grew from 345 to 865."
              }
            },
            {
              "@type": "Question",
              "name": "What does the CCTA growth curve mean for radiology and cardiology reporting turnaround?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "More scans plus more add-on plaque-analysis orders means more structured data layered onto every CCTA report, arriving faster than most groups can hire. Reporting workflow, not image acquisition, becomes the bottleneck. AI-assisted drafting that produces a structured, radiologist-reviewed report can absorb that kind of volume growth without a proportional increase in headcount."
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
                Policy &amp; Reimbursement
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              CT coronary angiography volume is surging.<br />
              <span className="text-white/60">Is reporting ready?</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A new Category I CPT code for AI coronary plaque analysis went into effect January 1, 2026 — completing a two-year reimbursement buildout around CT coronary angiography. Claims data already shows the volume response. The open question is whether reporting throughput can keep pace.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '104%', label: 'CCTA technical fee increase', sub: '$175 (2024) to $357 (2025)' },
            { stat: '~200%', label: 'Rise in CCTA case volume', sub: 'year over year, per SCCT' },
            { stat: '273%', label: 'Plaque-analysis claim growth', sub: 'in two quarters after new CPT code' },
            { stat: '865', label: 'Sites billing for plaque AI', sub: 'up from 345 a year earlier' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The reimbursement picture is now complete
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                CT coronary angiography has spent the last two years moving from a well-regarded but under-paid test to one with a full reimbursement pathway, layer by layer. In the <a href="https://www.acr.org/News-and-Publications/2026/hospitals-must-act-to-maintain-higher-ccta-code-reimbursement" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">2025 Hospital Outpatient Prospective Payment System final rule</a>, CMS reassigned the base CCTA codes (75572-75574) from APC 5571 to the higher-paying APC 5572, lifting the technical fee from about $175 in 2024 to $357 in 2025 — a 104% increase. The reassignment is still provisional heading into 2026, and the American College of Radiology, American College of Cardiology and Society of Cardiovascular Computed Tomography have told hospitals they need to update their chargemasters to keep it rather than risk CMS reverting to the lower rate.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The AI layer on top of the scan followed a similar arc. CT-derived fractional flow reserve (FFR-CT) — software that estimates whether a visible narrowing is actually restricting blood flow — became, per <a href="https://cardiovascularbusiness.com/topics/cardiac-imaging/computed-tomography-ct/reimbursement-expected-drive-implementation-ccta-ai-powered-plaque-analysis" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Cardiovascular Business</a>, the first medical-imaging AI algorithm to receive a permanent Category I CPT code: 75580, effective January 1, 2024 per <a href="https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleid=58814" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">CMS's coding record</a>, replacing four temporary Category III tracking codes (0501T-0504T). Payer coverage under the new code began broadly in 2025.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                AI coronary plaque quantification — software that measures and characterizes the plaque itself, rather than just flagging a narrowed vessel — went through the same transition a year later. <a href="https://cardiovascularbusiness.com/topics/cardiac-imaging/computed-tomography-ct/reimbursement-expected-drive-implementation-ccta-ai-powered-plaque-analysis" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Category I CPT 75577 took effect January 1, 2026</a>, replacing the temporary tracking codes (0623T-0626T) the category had used since 2022. This is no longer a one-vendor story: six separate plaque-quantification products had FDA clearance by late 2025, the first in 2020 and the most recent that October, so the new code applies across a maturing, multi-vendor category rather than a single product.
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Service</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Before</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Now</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">Payment change</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] font-light">Base CCTA (75572-75574)</td>
                      <td className="py-3 pr-4 text-[#444] font-light">APC 5571</td>
                      <td className="py-3 pr-4 text-[#444] font-light">APC 5572 (provisional)</td>
                      <td className="py-3 text-[#444] font-light">$175 → $357 technical fee (+104%)</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] font-light">FFR-CT analysis</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Cat III 0501T-0504T</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Cat I 75580 (2024)</td>
                      <td className="py-3 text-[#444] font-light">First imaging-AI algorithm with permanent CPT status</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-[#444] font-light">AI plaque quantification</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Cat III 0623T-0626T</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Cat I 75577 (2026)</td>
                      <td className="py-3 text-[#444] font-light">Routine billing across 6 FDA-cleared products</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Volume is already answering the incentive
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                At its 2026 annual meeting, the <a href="https://cardiovascularbusiness.com/topics/professional-associations/cardiology-associations/scct/scct-highlights-payment-gains-policy-challenges-coronary-ct-use-surges" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Society of Cardiovascular Computed Tomography reported</a> that CCTA use had risen roughly 200% over the prior year, attributing the jump to improved reimbursement, broader guideline recommendations, and accumulating evidence that CCTA reduces unnecessary invasive coronary angiography. Hospital adoption of the higher-paying APC classification reached about 23% in its first year — SCCT's stated goal is 50% — and CMS's proposed 2027 OPPS rule includes a further 12% CCTA payment increase. As SCCT Health Policy and Practice Committee chair Ahmad M. Slim put it regarding the separate pattern of recurring Medicare physician-payment cuts that have run alongside these technical-fee gains: "You cannot have a 2.5% reduction in perpetuity."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The AI add-on is growing even faster off a smaller base. Following expanded commercial payer coverage in October 2025 and the new Category I code in January 2026, AI plaque-analysis claims climbed from 1.9% of CCTA claims in Q4 2025 to 7.09% in Q2 2026 — a 273% increase in two quarters — and the number of facilities billing for it grew from 345 to 865, according to <a href="https://www.itnonline.com/content/medscout-releases-27-radiology-market-outlook" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">MedScout's 2027 Radiology Market Outlook</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Reimbursement coverage still only applies to symptomatic indications — screening patients remain self-pay — but that segment is growing on its own momentum. Trade coverage of outpatient cardiac imaging networks has reported roughly an even split between symptomatic and preventive-screening CCTA volume at some large practices, with <a href="https://radiologybusiness.com/topics/cardiac-imaging/computed-tomography-ct/circle-ai-plaque-analysis-expands-role-ccta-cardiovascular-risk-assessment" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">roughly one in five CCTA studies now carrying an additional order for AI plaque analysis</a>, reflecting its use for the kind of deeper risk profiling that CAC scoring alone can't provide, since calcium scores miss non-calcified plaque entirely.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the growth curve means for CT reporting throughput
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                None of this growth is free on the reporting side. A CCTA with an add-on plaque-quantification order doesn't just add a scan to the worklist — it adds a second structured dataset (plaque burden, composition, stenosis grading) that has to be reconciled with the base coronary read before a report goes out. When claims for that add-on triple in two quarters, as they just did, the volume math changes faster than most groups can hire reading cardiologists or cardiac-trained radiologists.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That is already showing up as a workflow decision, not just a staffing one: industry coverage of the plaque-analysis shift notes that groups processing plaque quantification in-house, rather than routing studies out to an external core lab, report meaningfully faster turnaround than groups that don't. The same throughput math applies to the broader CT volume surge — see our <Link to="/blog/ct-report-turnaround-time-benchmarks-2026/" className="text-xaid-blue-strong underline underline-offset-2">CT report turnaround time benchmarks</Link> for how far routine reads already drift from the ACR's 24-hour target once volume climbs.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The pattern across this growth curve — more exams, more add-on orders, more structured data per study, same headcount — is the exact throughput problem AI-assisted CT reporting is built to absorb. xAID's foundation models generate a structured draft report directly from the CT data, xAID's in-house radiologist reviews every preliminary, and the result arrives ready-to-sign for the reading radiologist. As CCTA volume and plaque-analysis orders keep climbing through 2027, that's the math imaging centers will need: output scaling with case volume, not with new hires.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Why is CT coronary angiography (CCTA) volume growing so quickly?',
                    a: 'Three forces are converging: Medicare raised the technical payment for base CCTA codes (75572-75574) by 104% between 2024 and 2025, broader chest-pain guidelines have made CCTA a first-line test for symptomatic patients, and AI coronary plaque quantification received its own permanent CPT code (75577) on January 1, 2026. The Society of Cardiovascular Computed Tomography reported CCTA use rose roughly 200% in the year leading into its 2026 annual meeting.',
                  },
                  {
                    q: 'What changed with Medicare reimbursement for CCTA in 2025 and 2026?',
                    a: "In the 2025 Hospital Outpatient Prospective Payment System final rule, CMS reassigned CCTA codes 75572-75574 from APC 5571 to the higher-paying APC 5572, lifting the technical fee from about $175 to $357 (104%), though the reassignment remains provisional and hospitals must update their chargemasters to keep it. CMS's proposed 2027 OPPS rule includes a further 12% CCTA payment increase.",
                  },
                  {
                    q: 'Is AI coronary plaque analysis now reimbursed separately from the base CCTA scan?',
                    a: 'Yes. CPT 75577, effective January 1, 2026, replaced the temporary Category III tracking codes (0623T-0626T) that plaque-quantification software had used since 2022. Six AI plaque-quantification products had FDA clearance by late 2025. Within two quarters of the new code and expanded payer coverage, plaque-analysis claims rose from 1.9% to 7.09% of all CCTA claims, and the number of billing sites grew from 345 to 865.',
                  },
                  {
                    q: 'What does the CCTA growth curve mean for radiology and cardiology reporting turnaround?',
                    a: 'More scans plus more add-on plaque-analysis orders means more structured data layered onto every CCTA report, arriving faster than most groups can hire. Reporting workflow, not image acquisition, becomes the bottleneck. AI-assisted drafting that produces a structured, radiologist-reviewed report can absorb that kind of volume growth without a proportional increase in headcount.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://www.acr.org/News-and-Publications/2026/hospitals-must-act-to-maintain-higher-ccta-code-reimbursement" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">American College of Radiology</a>; <a href="https://www.cms.gov/medicare-coverage-database/view/article.aspx?articleid=58814" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">CMS Medicare Coverage Database</a>; <a href="https://cardiovascularbusiness.com/topics/cardiac-imaging/computed-tomography-ct/reimbursement-expected-drive-implementation-ccta-ai-powered-plaque-analysis" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Cardiovascular Business (CPT 75577/75580, FDA clearances)</a>; <a href="https://cardiovascularbusiness.com/topics/professional-associations/cardiology-associations/scct/scct-highlights-payment-gains-policy-challenges-coronary-ct-use-surges" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Cardiovascular Business (SCCT 2026)</a>; <a href="https://www.itnonline.com/content/medscout-releases-27-radiology-market-outlook" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Imaging Technology News (MedScout 2027 Radiology Market Outlook)</a>; <a href="https://radiologybusiness.com/topics/cardiac-imaging/computed-tomography-ct/circle-ai-plaque-analysis-expands-role-ccta-cardiovascular-risk-assessment" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Built for the volume curve, not around it"
          sub="See how xAID's AI-assisted CT reporting keeps pace as case volume climbs. Try it on 5 free studies."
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
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Coronary CT Angiography AI Just Found a Problem Nobody Ordered</div>
              </Link>
              <Link to="/blog/ct-report-turnaround-time-benchmarks-2026/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">CT Report Turnaround Time Benchmarks 2026</div>
              </Link>
              <Link to="/blog/radiologist-turnaround-time-performance-metric/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Is Turnaround Time a Fair Way to Score Radiologists?</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CtCoronaryAngiographyReimbursementVolumeGrowth;
