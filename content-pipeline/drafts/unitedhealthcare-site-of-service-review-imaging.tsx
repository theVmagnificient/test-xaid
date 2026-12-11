import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const UnitedhealthcareSiteOfServiceReviewImaging = () => {
  const post = {
    title: 'UnitedHealthcare Drops Site-of-Service Review for Outpatient CT and MRI',
    dateIso: '2026-12-10',
    date: 'December 10, 2026',
    category: 'Market & Policy',
    readingTime: 8,
    description:
      "Effective Dec 1, 2026, UnitedHealthcare eliminated its separate site-of-service review for outpatient hospital CT, MRI and MRA — a utilization-management checkpoint it ran since 2019. Procedure-level prior auth remains, but one more friction point on imaging volume is gone.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>UnitedHealthcare Drops Imaging Site-of-Service Review | xAID</title>
        <meta name="description" content="UnitedHealthcare eliminated its site-of-service review for outpatient CT, MRI and MRA on Dec 1, 2026, ending a UM checkpoint it ran since 2019." />
        <link rel="canonical" href="https://xaid.ai/blog/unitedhealthcare-site-of-service-review-imaging" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="UnitedHealthcare Drops Imaging Site-of-Service Review | xAID" />
        <meta property="og:description" content="UnitedHealthcare eliminated its site-of-service review for outpatient CT, MRI and MRA on Dec 1, 2026, ending a UM checkpoint it ran since 2019." />
        <meta property="og:url" content="https://xaid.ai/blog/unitedhealthcare-site-of-service-review-imaging" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="UnitedHealthcare Drops Imaging Site-of-Service Review | xAID" />
        <meta name="twitter:description" content="UnitedHealthcare eliminated its site-of-service review for outpatient CT, MRI and MRA on Dec 1, 2026, ending a UM checkpoint it ran since 2019." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/unitedhealthcare-site-of-service-review-imaging" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/unitedhealthcare-site-of-service-review-imaging",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "imaging prior authorization, site-of-service review, UnitedHealthcare imaging policy, outpatient CT MRI utilization management, radiology reporting capacity"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did UnitedHealthcare change about site-of-service reviews for imaging?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Effective December 1, 2026, UnitedHealthcare eliminated the separate site-of-service review for CT, MRI and MR angiography (MRA) performed in hospital outpatient settings, for commercial plans, Individual Exchange plans, Oxford plans, and the UnitedHealthcare Community Plan of North Carolina. Procedure-level prior authorization still applies when a member's benefit plan requires a medical-necessity review — only the separate site-of-care checkpoint is gone."
              }
            },
            {
              "@type": "Question",
              "name": "What is a site-of-service review, and how is it different from prior authorization?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A site-of-service (or site-of-care) review is a utilization-management check on where an imaging exam is performed — for example, a hospital outpatient department versus a freestanding imaging center or physician office — separate from prior authorization, which asks whether the exam is medically necessary at all. UnitedHealthcare's 2026 change removes the \"where\" checkpoint for the affected outpatient CT, MRI and MRA exams; the \"whether\" checkpoint (prior authorization) is unaffected where a plan already requires it."
              }
            },
            {
              "@type": "Question",
              "name": "Why did UnitedHealthcare originally require site-of-service reviews for CT and MRI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "UnitedHealthcare introduced the site-of-service review in February 2019 to steer routine outpatient imaging away from hospital outpatient departments, which the insurer estimated could cost up to 165% more than the same exam at a freestanding center or physician office. At the time, 47% of radiology services and outpatient surgeries among its members were already delivered at freestanding sites, with a stated goal of 55% by 2030. The American College of Radiology opposed the original policy and won exemptions for pediatric patients."
              }
            },
            {
              "@type": "Question",
              "name": "What does removing a utilization-management checkpoint mean for imaging reporting capacity?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Removing an administrative checkpoint tends to reduce friction between an ordering clinician and a completed scan, which can mean more studies flowing into already-strained reading queues. That matters because imaging volume is already outpacing radiologist supply: the ACR's Harvey L. Neiman Health Policy Institute projects CT volume could grow up to 25% by 2055 against a projected ~21% growth in the radiologist workforce, and a 2026 county-level study found 53.8% of U.S. counties have no documented local radiologist. When a payer stops gatekeeping where or whether a scan happens, the downstream constraint shifts to how fast that scan gets a signed report."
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
              UnitedHealthcare drops site-of-service review<br />
              <span className="text-white/60">for outpatient CT and MRI</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A utilization-management checkpoint that stood for seven years just came off outpatient advanced imaging. It's a narrower change than prior-authorization reform — but it points the same direction: fewer stops between an ordered scan and a completed one, and a reporting queue that has to absorb whatever comes through.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: 'Dec 1, 2026', label: 'Policy takes effect', sub: 'outpatient CT, MRI, MRA' },
            { stat: '2019–2026', label: 'Review was in force', sub: 'now eliminated' },
            { stat: '25%', label: 'Projected CT volume growth', sub: 'by 2055, Neiman Institute' },
            { stat: '53.8%', label: 'US counties, no radiologist', sub: '2026 county-level study' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What UnitedHealthcare actually changed
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                UnitedHealthcare has run a separate <em>site-of-service</em> review on certain outpatient advanced imaging since <a href="https://www.cmadocs.org/newsroom/news/view/ArticleId/27924/UnitedHealthcare-delays-outpatient-advanced-radiology-policy-until-February-1" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">February 2019</a> — pushed back a month from its original January 1, 2019 start date — a utilization-management check distinct from ordinary prior authorization. Where prior auth asks whether a CT or MRI is medically necessary, the site-of-service review asked <em>where</em> it could be performed, scrutinizing exams ordered for a hospital outpatient department in a way it did not scrutinize the same exam ordered at a freestanding imaging center or physician office, according to <a href="https://www.xifin.com/billing-beat/unitedhealthcare-institute-site-care-reviews-certain-advanced/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reporting on the original 2019 rollout</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That second checkpoint is now gone. Effective <strong>December 1, 2026</strong>, UnitedHealthcare eliminated the separate site-of-service review for outpatient hospital <strong>CT, MRI and MR angiography (MRA)</strong> exams across its commercial plans, Individual Exchange plans, Oxford plans, and the UnitedHealthcare Community Plan of North Carolina, per <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-economics/unitedhealthcare-drops-site-service-reviews-advanced-imaging" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a> and corroborating <a href="https://wisevoter.com/world/us/2026/12/09/unitedhealthcare-drops-outpatient-ct-mri-site-review" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">trade coverage</a> and <a href="https://www.horizonrevenuesolutions.com/post/uhc-ct-mri-site-of-service-december-2026" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">revenue-cycle guidance</a> issued to billing teams. Procedure-level prior authorization is unaffected where a member's benefit plan already requires a medical-necessity review — this change removes one specific UM lever, not imaging gatekeeping altogether. UnitedHealthcare has framed the move as intended to simplify access to care and reduce the administrative burden it previously placed on radiology practices, hospitals and referring providers.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The original policy had a clear cost rationale. When UnitedHealthcare introduced site-of-service reviews, it <a href="https://radiologybusiness.com/topics/economics/unitedhealthcare-radiology-outpatient-imaging" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">estimated</a> that routine diagnostic imaging performed in a hospital outpatient department could cost up to <strong>165% more</strong> than the same exam at a freestanding center or physician office. At the time, 47% of radiology services and outpatient surgeries among its members were already delivered at freestanding sites, and the insurer had set a goal of reaching 55% by 2030. The American College of Radiology opposed the 2019 policy and won exemptions for pediatric imaging; this time, the ACR is reported to have supported dropping the site-of-service checkpoint.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A demand-surge signal, not a billing footnote
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                It's tempting to read this as back-office housekeeping — one less form for a scheduling desk to file. But a site-of-service review is still a checkpoint a scan has to clear before it happens, and removing one, like loosening prior authorization, has the same directional effect: fewer administrative stops between an order and a completed exam. This is a distinct lever from the prior-authorization and code-level denial reforms moving through Medicare Advantage and pediatric imaging — it targets <em>where</em> a scan is performed rather than <em>whether</em> it's approved — but it points the same way: payers are, in places, choosing to get out of imaging's way.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That matters because the scanner was never the tight constraint in US imaging. The radiologist supply is. The ACR's Harvey L. Neiman Health Policy Institute projects CT volume could grow by as much as <strong>25% by 2055</strong>, against a radiologist workforce <a href="https://www.acr.org/Clinical-Resources/Publications-and-Research/ACR-Bulletin/2026/radiologist-shortage-work-force-update" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">projected to grow only about 21%</a> over the same period. A 2026 county-level analysis of imaging infrastructure found <strong>53.8%</strong> of US counties have no documented local radiologist at all, with roughly <strong>6.4 million</strong> Americans living in counties with neither a local radiologist nor imaging equipment, according to a <a href="https://pubmed.ncbi.nlm.nih.gov/42829255/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">study indexed on PubMed</a>. Every utilization-management checkpoint that comes off adds volume onto a workforce that was already behind.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Put plainly: when a payer stops gatekeeping where or whether imaging happens, the exam still has to be read. The bottleneck doesn't disappear — it moves from the authorization desk to the reading room.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where the constraint sits, before and after
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-6">
                The table below traces this specific UM lever — site-of-service review, not procedure-level prior authorization — through its removal.
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium text-sm">Stage</th>
                      <th className="py-3 px-4 text-[#0D0D0D] font-medium text-sm">With site-of-service review</th>
                      <th className="py-3 pl-4 text-[#0D0D0D] font-medium text-sm">After Dec 1, 2026</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#666] text-[14px] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Hospital outpatient CT/MRI/MRA</td>
                      <td className="py-3 px-4">Separate UM review of the care setting, on top of any prior auth</td>
                      <td className="py-3 pl-4">No separate site review; prior auth only if the plan requires it</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Administrative stops before the scan</td>
                      <td className="py-3 px-4">Two possible checkpoints: medical necessity and location</td>
                      <td className="py-3 pl-4">One possible checkpoint: medical necessity, where applicable</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Volume reaching the reading queue</td>
                      <td className="py-3 px-4">Some outpatient hospital exams delayed or rerouted by site review</td>
                      <td className="py-3 pl-4">Higher — one fewer friction point on where exams land</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Binding constraint</td>
                      <td className="py-3 px-4">Payer utilization management</td>
                      <td className="py-3 pl-4">Radiologist reporting capacity</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Three implications for imaging operations
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Hospital outpatient departments regain volume with less friction',
                    desc: 'Without a separate review of care setting, exams ordered for a hospital outpatient department move with one less administrative stop. Scheduling and capacity planning in those departments should account for it, not assume the mix stays flat.',
                  },
                  {
                    title: 'Site economics have not disappeared, just one checkpoint on them',
                    desc: 'UnitedHealthcare\'s underlying cost incentives toward freestanding sites are unchanged — only the separate UM review is gone. Referral patterns and site-of-care steering will keep operating through benefit design, not administrative gatekeeping.',
                  },
                  {
                    title: 'Reporting throughput becomes the rate-limiting step',
                    desc: "Fewer authorization-side stops across prior auth and site review both point the same way: more approved studies, sooner. Capacity planning has to follow the read, not just the scan, or an administrative backlog simply becomes a reporting backlog.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of this requires a prediction about how much volume actually shifts — the direction is enough. Every utilization-management checkpoint that comes off a CT or MRI order adds pressure to a radiologist supply that is already short relative to imaging demand. AI CT reporting built on <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="text-xaid-blue-strong underline underline-offset-2">foundation models</Link> is built for exactly that gap: it produces a structured, comprehensive, ready-to-sign report draft for every study, with xAID's in-house radiologist reviewing each preliminary before it reaches the reading room — so added volume from policy changes like this one lands as a shorter review, not a longer queue.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What did UnitedHealthcare change about site-of-service reviews for imaging?',
                    a: "Effective December 1, 2026, UnitedHealthcare eliminated the separate site-of-service review for CT, MRI and MR angiography (MRA) performed in hospital outpatient settings, for commercial plans, Individual Exchange plans, Oxford plans, and the UnitedHealthcare Community Plan of North Carolina. Procedure-level prior authorization still applies when a member's benefit plan requires a medical-necessity review — only the separate site-of-care checkpoint is gone.",
                  },
                  {
                    q: 'What is a site-of-service review, and how is it different from prior authorization?',
                    a: 'A site-of-service (or site-of-care) review is a utilization-management check on where an imaging exam is performed — for example, a hospital outpatient department versus a freestanding imaging center or physician office — separate from prior authorization, which asks whether the exam is medically necessary at all. UnitedHealthcare\'s 2026 change removes the "where" checkpoint for the affected outpatient CT, MRI and MRA exams; the "whether" checkpoint (prior authorization) is unaffected where a plan already requires it.',
                  },
                  {
                    q: 'Why did UnitedHealthcare originally require site-of-service reviews for CT and MRI?',
                    a: 'UnitedHealthcare introduced the site-of-service review in February 2019 to steer routine outpatient imaging away from hospital outpatient departments, which the insurer estimated could cost up to 165% more than the same exam at a freestanding center or physician office. At the time, 47% of radiology services and outpatient surgeries among its members were already delivered at freestanding sites, with a stated goal of 55% by 2030. The American College of Radiology opposed the original policy and won exemptions for pediatric patients.',
                  },
                  {
                    q: 'What does removing a utilization-management checkpoint mean for imaging reporting capacity?',
                    a: "Removing an administrative checkpoint tends to reduce friction between an ordering clinician and a completed scan, which can mean more studies flowing into already-strained reading queues. That matters because imaging volume is already outpacing radiologist supply: the ACR's Harvey L. Neiman Health Policy Institute projects CT volume could grow up to 25% by 2055 against a projected ~21% growth in the radiologist workforce, and a 2026 county-level study found 53.8% of U.S. counties have no documented local radiologist. When a payer stops gatekeeping where or whether a scan happens, the downstream constraint shifts to how fast that scan gets a signed report.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-economics/unitedhealthcare-drops-site-service-reviews-advanced-imaging" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, with additional detail from <a href="https://wisevoter.com/world/us/2026/12/09/unitedhealthcare-drops-outpatient-ct-mri-site-review" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Wisevoter</a>, <a href="https://www.horizonrevenuesolutions.com/post/uhc-ct-mri-site-of-service-december-2026" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Horizon Revenue Solutions</a>, historical policy reporting via <a href="https://www.xifin.com/billing-beat/unitedhealthcare-institute-site-care-reviews-certain-advanced/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">XIFIN</a>, <a href="https://www.cmadocs.org/newsroom/news/view/ArticleId/27924/UnitedHealthcare-delays-outpatient-advanced-radiology-policy-until-February-1" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">California Medical Association</a> and <a href="https://radiologybusiness.com/topics/economics/unitedhealthcare-radiology-outpatient-imaging" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. Workforce figures from the ACR Harvey L. Neiman Health Policy Institute's <a href="https://www.acr.org/Clinical-Resources/Publications-and-Research/ACR-Bulletin/2026/radiologist-shortage-work-force-update" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">2026 workforce update</a> and a <a href="https://pubmed.ncbi.nlm.nih.gov/42829255/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">2026 county-level imaging infrastructure study</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="More studies are coming. Reads need to keep pace."
          sub="xAID's foundation-model reports give radiologists a ready-to-sign draft on every study. Try it on 5 free studies."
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
              <Link to="/blog/radiology-prior-authorization-imaging-throughput/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Radiology Prior Authorization Reform and Imaging Throughput</div>
              </Link>
              <Link to="/blog/unitedhealthcare-pediatric-imaging-prior-authorization/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">UnitedHealthcare Drops Prior Auth on 2,000+ Pediatric Imaging Codes</div>
              </Link>
              <Link to="/blog/radiologist-shortage-2026-ai-ct-reporting/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Radiology Workforce</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Radiologist Shortage 2026: The Real Numbers</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default UnitedhealthcareSiteOfServiceReviewImaging;
