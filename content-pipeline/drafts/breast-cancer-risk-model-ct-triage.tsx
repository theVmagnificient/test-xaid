import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const BreastCancerRiskModelCtTriage = () => {
  const post = {
    title: 'A Personalized Breast Cancer Risk Model Cut Mammogram Frequency for 87% of Women Under 50 — The Same Logic Applies to CT Reporting Queues',
    dateIso: '2026-12-21',
    date: 'December 21, 2026',
    category: 'Operations',
    readingTime: 7,
    description: "A 9,761-woman Singapore-Malaysia study found a personalized risk score let 87% of women aged 40-49 safely space out mammograms. The risk-stratification logic behind it is the same one that should govern how a CT reporting queue is prioritized.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Fewer Mammograms, Same Logic for CT Triage | xAID</title>
        <meta name="description" content="A 9,761-woman study found 87% of women 40-49 could safely space out mammograms using a risk score. The same logic applies to CT reporting queues." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Fewer Mammograms, Same Logic for CT Triage | xAID" />
        <meta property="og:description" content="A 9,761-woman study found 87% of women 40-49 could safely space out mammograms using a risk score. The same logic applies to CT reporting queues." />
        <meta property="og:url" content="https://xaid.ai/blog/breast-cancer-risk-model-ct-triage/" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Fewer Mammograms, Same Logic for CT Triage | xAID" />
        <meta name="twitter:description" content="A 9,761-woman study found 87% of women 40-49 could safely space out mammograms using a risk score. The same logic applies to CT reporting queues." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <link rel="canonical" href="https://xaid.ai/blog/breast-cancer-risk-model-ct-triage/" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/breast-cancer-risk-model-ct-triage/" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/breast-cancer-risk-model-ct-triage/",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "breast cancer risk model, personalized breast cancer screening, polygenic risk score mammography, AI CT triage, radiology worklist prioritization"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is the breast cancer risk model behind this study?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It's the BREATHE (BREAst screening Tailored for HEr) risk model, developed by A*STAR's Genome Institute of Singapore with the National University of Singapore and Cancer Research Malaysia. It combines a polygenic risk score (hundreds of common genetic variants), established clinical risk factors from the Gail model, and breast imaging findings such as mammographic density to produce an individualized five-year risk estimate, published in BMC Medicine in October 2026."
              }
            },
            {
              "@type": "Question",
              "name": "How many women could safely reduce mammogram frequency under personalized risk screening?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Analyzing 9,761 women across three cohorts — the prospective BREATHE cohort of healthy women plus two retrospective case cohorts in Singapore and Malaysia — researchers found that close to 87% of healthy women aged 40 to 49 could move away from annual mammography under the personalized model — more than 38% to a deferred schedule and close to 48% to screening every two years instead of every year."
              }
            },
            {
              "@type": "Question",
              "name": "Does a risk-based model like this replace radiologist review?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No, and the study's own numbers show why it can't. Within the prospective BREATHE cohort, of 41 breast cancers diagnosed during follow-up, the combined risk model's screening-eligible pool captured 35 of them (about 85% of cases) — but 6 arose in women the model had classified as lower risk. In a separate analysis of retrospective case cohorts in Singapore and Malaysia, the combined model also captured a higher share of cancers than genetic risk alone (roughly 69% versus 54%). Risk stratification reallocates how often or how urgently a case is looked at; it does not substitute for expert review of the findings once an exam happens."
              }
            },
            {
              "@type": "Question",
              "name": "How does breast cancer risk stratification relate to CT reporting?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The underlying logic transfers even though the clinical context doesn't. A flat population rule — screen everyone annually, or read every CT in the order it lands in the queue within one fixed turnaround target — treats a low-risk case and a high-risk case identically. Risk-stratified logic measures an actual risk signal per case and allocates the scarce resource (screening frequency, or a radiologist's next read) accordingly. In CT reporting, that means AI-prioritized triage reorders a pending worklist by the statistical likelihood a study contains a critical finding — every study still gets a full, radiologist-reviewed report, but the ones most likely to be urgent are read first."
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
                Operations
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              A risk model cut mammograms for 87% of women under 50.<br />
              <span className="text-white/60">CT reporting queues run on the same logic.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A 9,761-woman study out of Singapore and Malaysia found that a personalized risk score — not a calendar — can safely decide how often most younger women need a mammogram. It's a mammography study, but the resource-allocation logic underneath it is exactly the argument for prioritizing a CT reading queue by risk instead of by arrival order.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '87%', label: 'Women 40–49 could screen less often', sub: 'personalized risk model' },
            { stat: '9,761', label: 'Women studied', sub: '3 cohorts, Singapore + Malaysia' },
            { stat: '48%', label: 'Could move to biennial screening', sub: 'vs annual' },
            { stat: '35 of 41', label: 'Cancers caught in screening-eligible group', sub: '85% of BREATHE cases' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the study actually tested
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Researchers at A*STAR's Genome Institute of Singapore, working with the National University of Singapore's Yong Loo Lin School of Medicine and Cancer Research Malaysia, built a risk model under Singapore's BREAst screening Tailored for HEr (<strong>BREATHE</strong>) programme and tested it against real outcomes in <a href="https://doi.org/10.1186/s12916-026-05334-5" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">a study published in <em>BMC Medicine</em></a> in October 2026, as first reported by <a href="https://radiologybusiness.com/topics/medical-imaging/womens-imaging/personalized-risk-model-could-reduce-mammography-frequency-most-women-under-50" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The model combines three inputs that, individually, are already used in breast cancer risk assessment: a <strong>polygenic risk score</strong> (hundreds of common genetic variants associated with breast cancer), established <strong>clinical risk factors</strong> from the Gail model, and <strong>breast imaging findings</strong> such as mammographic density and prior recalls. The team ran it against outcomes in <strong>9,761 women</strong> across three cohorts — the prospective BREATHE cohort of healthy women, plus two retrospective case cohorts, the Singapore Breast Cancer Cohort and Malaysia's MyBrCa — rather than a single population, which is what gave the result enough weight to inform screening policy instead of just describing one hospital's patients.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The headline figure: for healthy women aged 40 to 49, close to <strong>87%</strong> were classified at a risk level low enough to move off annual mammography. Within that group, <strong>more than 38%</strong> could potentially defer screening until age 50 altogether, and <strong>close to 48%</strong> could move to a two-year interval instead of a yearly one, per <a href="https://ecancer.org/en/news/29396-personalised-breast-cancer-screening-could-allow-nearly-9-in-10-women-to-undergo-fewer-mammograms" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">ecancer's coverage</a> of the study.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The part that keeps the study honest
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                No risk model is a perfect filter, and this one says so in its own numbers. Within the prospective BREATHE cohort, of the <strong>41 breast cancers</strong> diagnosed during follow-up, the combined genetic-plus-clinical model's screening-eligible risk categories captured <strong>35</strong> of them — about <strong>85%</strong> of cases — while <strong>6 cancers</strong> occurred in women the model had placed in a lower-risk group, according to <a href="https://www.news-medical.net/news/20261217/Study-suggests-fewer-mammograms-for-low-risk-women-in-forties.aspx" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reporting on the paper</a>. A separate analysis of the retrospective Singapore and Malaysia case cohorts found the combined model captured roughly <strong>69%</strong> of cancers, versus about <strong>54%</strong> using a polygenic risk score alone — a different population and a different comparison, but the same direction: combining genetic and clinical signals outperforms genetics alone.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's not a flaw unique to this model; it's the built-in trade-off of any risk-stratification system. Spreading screening resources toward the people statistically more likely to need them improves overall efficiency and population-level outcomes — it does not, and cannot, guarantee zero misses at the individual level. Dr Li Jingmei, the study's corresponding author, framed the goal accordingly: combining genetic and clinical information moves screening toward <a href="https://www.asiaone.com/singapore/breast-cancer-screening-fewer-mammograms-singapore-study-women" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">"a more precise and personalised screening strategy that better reflects the actual risk faced by each woman"</a> — a statement about better resource allocation, not about eliminating risk.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The logic that generalizes, even though mammography doesn't
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Strip away the clinical specifics and BREATHE is an argument about how to spend a scarce resource. A flat, population-wide rule — everyone screens on the same calendar, or every exam moves through a queue in the order it arrived within one fixed turnaround target — allocates that resource identically regardless of actual risk. A risk-stratified rule measures a signal per case first, then allocates the resource according to that signal. The 87% figure isn't really about mammograms; it's evidence that risk-based allocation beats a flat rule when the underlying risk is genuinely uneven across the population — which it almost always is.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That same unevenness exists in a CT reporting queue. Not every pending chest, abdomen, or head CT carries the same likelihood of containing a time-sensitive finding, yet a flat turnaround-time target treats them as if they do — the queue equivalent of putting every 42-year-old on the same annual mammogram regardless of her actual risk profile.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">
                Flat rule vs. risk-stratified rule, in both settings
              </h2>
              <div className="table-scroll table-scroll--light overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">Setting</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">Flat population rule</th>
                      <th className="py-3 text-[#0D0D0D] text-sm font-medium">Risk-stratified rule</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#555] text-[14px] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Breast screening (BREATHE)</td>
                      <td className="py-3 pr-4">Every woman 40–49 screens annually</td>
                      <td className="py-3">~87% move to a longer interval based on polygenic + clinical + imaging risk</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">CT reporting queue</td>
                      <td className="py-3 pr-4">Every routine CT read in arrival order against one fixed turnaround target</td>
                      <td className="py-3">AI-flagged acuity signals reorder the queue so likely-urgent studies are read first</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">What changes</td>
                      <td className="py-3 pr-4">—</td>
                      <td className="py-3">Frequency or reading order, allocated by measured risk instead of the calendar or queue position</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">What doesn't change</td>
                      <td className="py-3 pr-4" colSpan={2}>Every case still gets a full, expert-reviewed result — triage changes when, not whether</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where the analogy breaks — on purpose
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The honest limit of this comparison matters more than the parallel itself. BREATHE's lowest-risk women can skip an exam entirely for a year or more — there's no image to review because it was never acquired. A CT reporting queue can't do that: the scan has already been performed, so there is no equivalent "defer" option once a study lands in the worklist. AI-prioritized triage in CT reporting only ever reorders which study a radiologist looks at next; it does not, and should not, remove any study from the read list. That's a narrower and safer use of risk-stratification logic than BREATHE applies to screening frequency — which is exactly the point: the same resource-allocation principle can justify very different actions depending on how much is at stake if the risk estimate is wrong.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                AI-assisted CT reporting applies the same risk-stratification idea to the one resource every reading practice is short on: a radiologist's attention. A foundation-model system can flag the studies in a pending queue statistically more likely to contain a critical finding, so those move to the front of the list — the CT-reporting analogue of BREATHE's risk score. What doesn't change is the review itself: every study in the queue, regardless of where AI ranks it, still gets a complete <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="text-xaid-blue-strong underline underline-offset-2">structured draft report</Link>, xAID's in-house radiologist reviews every preliminary, and it reaches the client ready-to-sign. Risk-based triage changes reading order; it never substitutes for review.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is the breast cancer risk model behind this study?',
                    a: "It's the BREATHE (BREAst screening Tailored for HEr) risk model, developed by A*STAR's Genome Institute of Singapore with the National University of Singapore and Cancer Research Malaysia. It combines a polygenic risk score (hundreds of common genetic variants), established clinical risk factors from the Gail model, and breast imaging findings such as mammographic density to produce an individualized five-year risk estimate, published in BMC Medicine in October 2026.",
                  },
                  {
                    q: 'How many women could safely reduce mammogram frequency under personalized risk screening?',
                    a: 'Analyzing 9,761 women across three cohorts — the prospective BREATHE cohort of healthy women plus two retrospective case cohorts in Singapore and Malaysia — researchers found that close to 87% of healthy women aged 40 to 49 could move away from annual mammography under the personalized model — more than 38% to a deferred schedule and close to 48% to screening every two years instead of every year.',
                  },
                  {
                    q: 'Does a risk-based model like this replace radiologist review?',
                    a: "No, and the study's own numbers show why it can't. Within the prospective BREATHE cohort, of 41 breast cancers diagnosed during follow-up, the combined risk model's screening-eligible pool captured 35 of them (about 85% of cases) — but 6 arose in women the model had classified as lower risk. In a separate analysis of retrospective case cohorts in Singapore and Malaysia, the combined model also captured a higher share of cancers than genetic risk alone (roughly 69% versus 54%). Risk stratification reallocates how often or how urgently a case is looked at; it does not substitute for expert review of the findings once an exam happens.",
                  },
                  {
                    q: 'How does breast cancer risk stratification relate to CT reporting?',
                    a: 'The underlying logic transfers even though the clinical context doesn’t. A flat population rule — screen everyone annually, or read every CT in the order it lands in the queue within one fixed turnaround target — treats a low-risk case and a high-risk case identically. Risk-stratified logic measures an actual risk signal per case and allocates the scarce resource (screening frequency, or a radiologist’s next read) accordingly. In CT reporting, that means AI-prioritized triage reorders a pending worklist by the statistical likelihood a study contains a critical finding — every study still gets a full, radiologist-reviewed report, but the ones most likely to be urgent are read first.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/medical-imaging/womens-imaging/personalized-risk-model-could-reduce-mammography-frequency-most-women-under-50" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, reporting on the BREATHE study published in <a href="https://doi.org/10.1186/s12916-026-05334-5" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue"><em>BMC Medicine</em></a> (October 2026), with additional figures from <a href="https://ecancer.org/en/news/29396-personalised-breast-cancer-screening-could-allow-nearly-9-in-10-women-to-undergo-fewer-mammograms" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">ecancer</a>, <a href="https://www.asiaone.com/singapore/breast-cancer-screening-fewer-mammograms-singapore-study-women" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">AsiaOne</a>, and <a href="https://www.news-medical.net/news/20261217/Study-suggests-fewer-mammograms-for-low-risk-women-in-forties.aspx" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">News-Medical</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Prioritize the queue. Review every study."
          sub="See how AI-assisted triage and a ready-to-sign report work together on your own CT volume. Try it on 5 free studies."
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
              <Link to="/blog/expedited-mammogram-recall-pathway/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">An Expedited Pathway Nearly Halved Mammogram Recall Wait Times</div>
              </Link>
              <Link to="/blog/ct-report-turnaround-time-benchmarks-2026/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">CT Report Turnaround Time Benchmarks 2026</div>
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

export default BreastCancerRiskModelCtTriage;
