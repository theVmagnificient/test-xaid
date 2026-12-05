import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const TeleradiologistTaxIcStaffingRisk = () => {
  const post = {
    title: 'The Teleradiologist Tax Case Is a Staffing-Model Warning',
    dateIso: '2026-12-05',
    date: 'December 5, 2026',
    category: 'Market & Policy',
    readingTime: 7,
    description: "A California trial court already sided with the state's tax agency against an out-of-state 1099 teleradiologist once. For teleradiology companies and imaging groups staffing with independent contractors, that's a workforce-structuring signal, not just one radiologist's legal bill.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Teleradiologist Tax Risk: 1099 vs W2 Staffing | xAID</title>
        <meta name="description" content="A California tax agency already won once against an out-of-state 1099 teleradiologist. What the case means for IC-vs-W2 staffing decisions and recruiting." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Teleradiologist Tax Risk: 1099 vs W2 Staffing | xAID" />
        <meta property="og:description" content="A California tax agency already won once against an out-of-state 1099 teleradiologist. What the case means for IC-vs-W2 staffing decisions and recruiting." />
        <meta property="og:url" content="https://xaid.ai/blog/teleradiologist-tax-ic-staffing-risk" />
        <link rel="canonical" href="https://xaid.ai/blog/teleradiologist-tax-ic-staffing-risk/" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Teleradiologist Tax Risk: 1099 vs W2 Staffing | xAID" />
        <meta name="twitter:description" content="A California tax agency already won once against an out-of-state 1099 teleradiologist. What the case means for IC-vs-W2 staffing decisions and recruiting." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/teleradiologist-tax-ic-staffing-risk" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/teleradiologist-tax-ic-staffing-risk",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "teleradiologist tax, teleradiology 1099 vs W2, independent contractor radiologist tax risk, teleradiology staffing model, Garcia-Rojas Franchise Tax Board"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is the teleradiologist tax case before the California Supreme Court?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Dr. Xavier Garcia-Rojas, a Texas-based radiologist, read imaging studies remotely for StatRad, a San Diego teleradiology company, between 2018 and 2020 without ever working in California. A California trial court sided with the state's Franchise Tax Board and let it tax him anyway, under a 'unitary business' theory. A Court of Appeal reversed that in May 2026, and the Franchise Tax Board asked the California Supreme Court on December 3, 2026 to overturn the reversal and reinstate its original, successful assertion of tax nexus."
              }
            },
            {
              "@type": "Question",
              "name": "Why does a tax dispute about one radiologist matter to teleradiology staffing companies?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Because the exposure in the case tracks the independent-contractor structure, not the individual. In a 1099 arrangement, a state tax agency's nexus claim lands on the contractor personally — as it did on Garcia-Rojas, who paid roughly $48,000 under protest and has now spent close to three years and three courts fighting it. Any company whose reading panel is built on out-of-state 1099 radiologists is asking each of those contractors to personally absorb that same risk every time a state tax agency tries a similar theory."
              }
            },
            {
              "@type": "Question",
              "name": "Does classifying a teleradiologist as a W2 employee instead of a 1099 contractor remove this risk?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It shifts the risk rather than removing it. Under a 1099 model, the individual radiologist generally bears personal state income tax nexus exposure. Under a W2 model, the employer typically takes on multi-state payroll withholding, unemployment insurance registration, and related compliance obligations in every state a remote employee works from. Separately, California exempts physicians from the ABC worker-classification test under Labor Code Section 2783 — but that exemption is not a safe harbor, and the Borello multi-factor test that applies instead can still reclassify a 1099 radiologist as an employee if the arrangement looks like employment in practice."
              }
            },
            {
              "@type": "Question",
              "name": "How does xAID's staffing model relate to this tax exposure?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "xAID's model doesn't scale by recruiting a larger bench of individually taxed, individually licensed 1099 radiologists across more states. AI produces a structured report draft, xAID's in-house radiologist reviews every preliminary, and the report reaches the client ready-to-sign by their own reading radiologist — a model where adding reporting capacity doesn't require adding more out-of-state independent contractors exposed to cases like this one."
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
                Market &amp; Policy
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              A tax agency already won this once<br />
              <span className="text-white/60">Here's what that means for 1099 teleradiology staffing</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              Don't read the California teleradiologist tax fight as one contractor's bad year. A trial court already let a state tax agency assert nexus over an out-of-state 1099 reader who never worked in the state. For any staffing model built on independent-contractor radiologists, that's a structural signal about who bears the risk — and who has to go recruit around it.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '$48K', label: 'Paid under protest', sub: 'by the contractor, personally' },
            { stat: '3 courts', label: 'Trial court to Supreme Court', sub: 'in one tax dispute' },
            { stat: '188 days', label: 'Median time to fill', sub: 'a radiology position (AAPPR benchmark)' },
            { stat: 'Dec 3, 2026', label: "FTB's Supreme Court brief", sub: 'seeking to restore its win' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The part of the story that isn't about one radiologist
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Dr. Xavier Garcia-Rojas is a Texas-based radiologist who read imaging studies under an independent-contractor agreement with StatRad, a San Diego teleradiology company, from 2018 to 2020. He worked exclusively from a home workstation in Texas and, according to <a href="https://radiologybusiness.com/topics/healthcare-management/legal-news/california-appeals-its-supreme-court-seeking-charge-income-taxes-out-state-teleradiologist" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2"><em>Radiology Business</em>'s coverage</a>, never set foot in California during the years in question. California's Franchise Tax Board assessed him anyway, under a "unitary business" theory that treated his solo reading practice as if it were an integrated, multistate enterprise. He paid roughly <strong>$48,000</strong> in taxes, penalties and interest under protest before suing for a refund, according to <a href="https://www.radfyi.org/remote-rad-wins-in-california-tax-ruling/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reporting on the ruling</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Here's the detail that gets lost when the case is framed as a happy ending: a trial court initially adopted the Franchise Tax Board's position and let California tax him. The state's theory worked — at least until Garcia-Rojas appealed. A California Court of Appeal reversed that result in a <a href="https://www4.courts.ca.gov/opinions/archive/A172054.PDF" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">published opinion on May 1, 2026</a> (Case No. A172054), holding that a sole proprietor performing one activity for one client cannot be a "unitary business," because that doctrine requires two or more integrated entities under common ownership — something a solo practice structurally is not. The ruling also rejected the Franchise Tax Board's reliance on <em>Bindley</em>, a 2019 precedent the Board had leaned on to apply unitary-business reasoning to out-of-state, self-employed workers simply because their clients were in California — the court called that non-binding decision's reasoning unconvincing, as a <a href="https://www.currentfederaltaxdevelopments.com/blog/2026/5/4/analysis-of-garcia-rojas-v-franchise-tax-board-the-limits-of-the-unitary-business-doctrine-for-sole-proprietors" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">tax-law analysis of the decision</a> explains.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That should have closed the file. It hasn't. The California Supreme Court agreed to hear the case in September 2026, and on December 3, 2026 the Franchise Tax Board filed its opening brief asking the justices to reverse the Court of Appeal and restore its original win — a filing <a href="https://news.bloombergtax.com/daily-tax-report-state/california-urges-justices-to-allow-taxation-of-texas-radiologist-9" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Bloomberg Tax reported</a> the same week. Three years in, three courts deep, the question of whether California can tax an out-of-state 1099 radiologist's remote reads is still unresolved — and a tax agency has already shown it can win that argument at least once.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Who actually carries this risk in a 1099 staffing model
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Notice who is named in the case caption: not StatRad, the teleradiology company that routed him the studies, but Garcia-Rojas personally. That's not an accident of litigation — it's how 1099 independent-contractor staffing is structured. The engaging company isn't typically the one holding state income tax nexus exposure; the individual contractor is. When a state tax agency tries a theory like this one, the radiologist is the one who gets the notice, pays the assessment "under protest," hires counsel, and spends years as the named party in an appellate case, win or lose.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That asymmetry is the real workforce-structuring signal in this case, and it shows up in three places:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'The company recruits the contractor, the contractor absorbs the tax fight',
                    desc: "A staffing company's 1099 contract gives it reading capacity across whichever states a radiologist is licensed in, without the company itself becoming a party to a multi-state tax dispute. The downside sits with the individual reader, who signed an independent-contractor agreement, not a tax-risk-sharing agreement.",
                  },
                  {
                    title: 'Physician status under California labor law is a separate, narrower question',
                    desc: "California's AB5 worker-classification law exempts physicians from the strict ABC test — Labor Code Section 2783(b) routes them to the older, more flexible Borello multi-factor test instead, per a legal analysis of the carve-out. But that exemption is not a safe harbor: a radiologist treated as 1099 in name only, with company-set schedules and company-provided tools, can still fail Borello and be reclassified as an employee. Garcia-Rojas's case is about tax sourcing, not worker classification — but a company facing one of these questions is often one audit away from facing the other.",
                  },
                  {
                    title: 'Recruiting friction compounds in an already-scarce labor market',
                    desc: "The median time to fill a radiology position is 188 days, per an AAPPR benchmark cited in a 2026 industry staffing report. A specialty that short-staffed can't easily absorb radiologists declining California-facing 1099 panels because the tail risk is a personal, multi-year tax fight even when the contractor ultimately wins.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                1099 and W2 don't remove the risk — they relocate it
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                It's tempting to read this case as an argument for converting a 1099 reading panel to W2 employment. That trades one exposure for another rather than eliminating it. Under a 1099 model, the individual contractor generally carries personal state income tax nexus risk, as Garcia-Rojas has for three years. Under a W2 model, the employer instead takes on multi-state payroll tax withholding, unemployment insurance registration, and workers' compensation obligations in every state a remote employee reads from — a different, company-level compliance burden rather than a personal one. Neither structure is free; the question for a staffing model is which party is better positioned to carry which kind of risk, and whether contractor agreements and pay are priced for it.
              </p>
              <div className="table-scroll table-scroll--light overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Staffing structure</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Who carries state tax/compliance risk</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Recruiting implication</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] font-light">1099 independent contractor panel</td>
                      <td className="py-3 pr-4 text-[#444] font-light">The individual radiologist — personal state income tax nexus exposure, as in Garcia-Rojas</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Harder to recruit for states with an active or recent nexus dispute; some readers will decline those panels</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] font-light">W2 remote employee</td>
                      <td className="py-3 pr-4 text-[#444] font-light">The employer — multi-state payroll withholding, unemployment insurance, and workers' comp registration</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Easier to recruit against (no personal tax exposure), but costlier and slower for the company to stand up in each new state</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-[#444] font-light">AI-drafted report, in-house-coordinated review</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Doesn't scale reporting capacity by adding more individually taxed, individually licensed contractors in new states</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Capacity growth isn't bottlenecked on recruiting around a specific state's tax posture</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mb-8">
                This is a structural comparison, not tax or legal advice. State tax nexus rules and worker-classification tests vary by state and are actively being litigated, as this case shows — any organization evaluating a specific staffing arrangement should get state-specific counsel.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where this leaves teleradiology companies and imaging groups
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The practical takeaway isn't that 1099 teleradiology staffing is broken — it's the dominant model in the industry for a reason, and Garcia-Rojas is, for now, winning. It's that a trial court already showed a state tax agency can successfully assert nexus over an out-of-state contractor, and that risk currently sits with the individual radiologist a company is trying to recruit, not with the company itself. That's a real line item: in contractor pay, in indemnification language, and in how hard a specific state's panel is to staff. AI-assisted CT reporting sidesteps that calculus by design — the AI produces a structured draft, xAID's in-house radiologist reviews every preliminary, and the report reaches the client ready-to-sign by their own reading radiologist, so adding reporting capacity doesn't mean recruiting an ever-larger bench of individually contracted, individually taxed readers into every state a client operates in.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is the teleradiologist tax case before the California Supreme Court?',
                    a: "Dr. Xavier Garcia-Rojas, a Texas-based radiologist, read imaging studies remotely for StatRad, a San Diego teleradiology company, between 2018 and 2020 without ever working in California. A California trial court sided with the state's Franchise Tax Board and let it tax him anyway, under a 'unitary business' theory. A Court of Appeal reversed that in May 2026, and the Franchise Tax Board asked the California Supreme Court on December 3, 2026 to overturn the reversal and reinstate its original, successful assertion of tax nexus.",
                  },
                  {
                    q: 'Why does a tax dispute about one radiologist matter to teleradiology staffing companies?',
                    a: "Because the exposure in the case tracks the independent-contractor structure, not the individual. In a 1099 arrangement, a state tax agency's nexus claim lands on the contractor personally — as it did on Garcia-Rojas, who paid roughly $48,000 under protest and has now spent close to three years and three courts fighting it. Any company whose reading panel is built on out-of-state 1099 radiologists is asking each of those contractors to personally absorb that same risk every time a state tax agency tries a similar theory.",
                  },
                  {
                    q: 'Does classifying a teleradiologist as a W2 employee instead of a 1099 contractor remove this risk?',
                    a: "It shifts the risk rather than removing it. Under a 1099 model, the individual radiologist generally bears personal state income tax nexus exposure. Under a W2 model, the employer typically takes on multi-state payroll withholding, unemployment insurance registration, and related compliance obligations in every state a remote employee works from. Separately, California exempts physicians from the ABC worker-classification test under Labor Code Section 2783 — but that exemption is not a safe harbor, and the Borello multi-factor test that applies instead can still reclassify a 1099 radiologist as an employee if the arrangement looks like employment in practice.",
                  },
                  {
                    q: "How does xAID's staffing model relate to this tax exposure?",
                    a: "xAID's model doesn't scale by recruiting a larger bench of individually taxed, individually licensed 1099 radiologists across more states. AI produces a structured report draft, xAID's in-house radiologist reviews every preliminary, and the report reaches the client ready-to-sign by their own reading radiologist — a model where adding reporting capacity doesn't require adding more out-of-state independent contractors exposed to cases like this one.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/legal-news/california-appeals-its-supreme-court-seeking-charge-income-taxes-out-state-teleradiologist" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, <a href="https://news.bloombergtax.com/daily-tax-report-state/california-urges-justices-to-allow-taxation-of-texas-radiologist-9" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Bloomberg Tax</a>, the <a href="https://www4.courts.ca.gov/opinions/archive/A172054.PDF" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">California Court of Appeal opinion (Case No. A172054)</a>, <a href="https://www.currentfederaltaxdevelopments.com/blog/2026/5/4/analysis-of-garcia-rojas-v-franchise-tax-board-the-limits-of-the-unitary-business-doctrine-for-sole-proprietors" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Current Federal Tax Developments</a>, <a href="https://www.radfyi.org/remote-rad-wins-in-california-tax-ruling/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">RadFYI</a>, <a href="https://baylegal.com/independent-contractor-vs-employee-for-healthcare-providers-in-california-ab-5/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Bay Legal (AB5 physician exemption analysis)</a>, and <a href="https://axisimagingnews.com/management-staffing/staffing-issue/radiologist-shortage-projected-grow-nearly-70-2032" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Axis Imaging News</a> (Medicus Healthcare Solutions staffing report). Figures are rounded as reported. This article is informational and is not tax or legal advice.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Add reporting capacity without adding contractor-tax exposure"
          sub="AI-drafted reports, in-house radiologist review on every preliminary, ready-to-sign by your reading radiologist. Try it on 5 free studies."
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
              <Link to="/blog/how-to-choose-a-teleradiology-company/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Buyer Guide</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">How to Choose a Teleradiology Company: A Buyer's Guide</div>
              </Link>
              <Link to="/blog/teleradiology-companies-policy-watchlist/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Policy &amp; Advocacy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Teleradiology Just Got Its Own Lobby: A Policy Watch-List</div>
              </Link>
              <Link to="/blog/teleradiology-jobs/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Careers</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Teleradiology Jobs: A 2026 Careers Guide for Radiologists</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default TeleradiologistTaxIcStaffingRisk;
