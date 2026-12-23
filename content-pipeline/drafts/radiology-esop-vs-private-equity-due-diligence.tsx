import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const RadiologyEsopVsPrivateEquityDueDiligence = () => {
  const post = {
    title: 'Radiology ESOP vs Private Equity: Due Diligence',
    dateIso: '2026-12-23',
    date: 'December 23, 2026',
    category: 'M&A & Ownership',
    readingTime: 8,
    description: 'A $12M Envision Radiology ESOP settlement reveals ERISA fiduciary risk behind employee ownership — a due-diligence checklist vs private equity.',
  };

  return (
    <>
      <Helmet defer={false}>
        <title>{post.title} | xAID</title>
        <meta name="description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${post.title} | xAID`} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content="https://xaid.ai/blog/radiology-esop-vs-private-equity-due-diligence" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} | xAID`} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/radiology-esop-vs-private-equity-due-diligence" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/radiology-esop-vs-private-equity-due-diligence",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "radiology practice ESOP vs private equity, radiology ESOP lawsuit, employee stock ownership plan radiology, radiology practice sale due diligence, ERISA fiduciary duty radiology"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did the Envision Radiology ESOP lawsuit allege?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Filed in 2021 as Harrison v. Envision Management Holding, Inc. Board of Directors, plaintiffs alleged that the trustee and other fiduciaries breached ERISA duties when the ESOP bought 100% of Envision's stock for $177 million in 2017. An early theory pointed to two different per-share prices paid in the same transaction; as the case neared its 2026 trial date, plaintiffs argued governance deficiencies and joint-venture terms supported an overpayment of as much as $40 million."
              }
            },
            {
              "@type": "Question",
              "name": "How much did Envision's ESOP lawsuit settle for, and who pays?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The parties agreed to a $12 million settlement, reached on the eve of trial in October 2026 and announced that December, subject to court approval. Envision Radiology itself was not a defendant and will pay or indemnify no more than $5 million of the total; the independent ESOP trustee and the company's founders and directors cover the rest. The settlement includes no admission of wrongdoing."
              }
            },
            {
              "@type": "Question",
              "name": "Why do radiology groups consider an ESOP instead of selling to private equity?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "An ESOP lets selling physicians cash out some equity while keeping day-to-day and strategic control, because the stock sits in a trust for employees rather than with an outside investor who typically takes board seats. Real Radiology, a 115-physician Omaha teleradiology group, converted to employee ownership in December 2026 — selling 49% into an ESOP trust while its two founders kept their stake — specifically to stay physician-led rather than sell to a private-equity platform."
              }
            },
            {
              "@type": "Question",
              "name": "What should a radiology group check before an ESOP sale?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Key due-diligence items include who selected and pays the independent trustee and that firm's litigation history, whether the appraisal used a single consistent share price, how the repurchase obligation to departing employees will be funded as the practice ages, what fiduciary-liability insurance covers the board members approving the deal, and whether the plan document's arbitration clause would actually hold up — a federal appeals court ruled Envision's did not bind ERISA breach-of-fiduciary-duty claims brought on behalf of the plan."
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
                M&amp;A &amp; Ownership
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              Radiology ESOP vs private equity:<br />
              <span className="text-white/60">what a $12M settlement adds to the checklist</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              ESOPs are pitched to radiology groups as the way to get liquidity without a private-equity buyer taking control. A $12 million ERISA settlement over Envision Radiology's 2017 ESOP sale shows the fiduciary-duty and valuation risk that path carries — risk a straight PE deal doesn't.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '$12M', label: 'ESOP lawsuit settlement', sub: 'Envision Radiology, 2026' },
            { stat: 'Up to $40M', label: 'Alleged overpayment', sub: 'in the 2017 ESOP purchase' },
            { stat: '14', label: 'New ESOP class actions', sub: 'filed industry-wide in 2025' },
            { stat: '5 yrs', label: 'Filing to settlement', sub: '2021–2026 litigation' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What actually happened at Envision
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                In 2017, an employee stock ownership plan bought 100% of Envision Management Holding, Inc. — the parent of Envision Radiology — for <strong>$177 million</strong> in equity value, according to <a href="https://radiologybusiness.com/topics/healthcare-management/legal-news/envision-radiology-employee-stock-ownership-lawsuit-settles-12-million" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a> (sources differ on this figure: plaintiffs' counsel and contemporaneous legal press instead cite a $163.7 million purchase price; this article uses the figure in Envision's own settlement statement). Four years later, a group of ESOP participants sued, in a case styled <em>Harrison v. Envision Management Holding, Inc. Board of Directors, et al.</em>, No. 1:21-cv-00304, in the U.S. District Court for the District of Colorado. The defendants were the plan's independent trustee, Envision's founders and former stockholders, and certain current and former directors — not Envision Radiology itself, which was never named as a defendant (<a href="https://www.cohenmilstein.com/case-study/envision-management-holding-inc-esop-litigation/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Cohen Milstein</a>; <a href="https://www.envrad.com/envision-radiology-esop-settlement/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Envision Radiology</a>).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The core claim was a breach of fiduciary duty under ERISA: that the trustee and other fiduciaries let the plan pay more than fair market value. An early version of the complaint pointed to the plan paying two different prices for the same stock in the same deal — about <strong>$1,770 per share</strong> for 64% of the shares and <strong>$1,404 per share</strong> for the remaining 36%, which plaintiffs calculated as roughly a <strong>$23.4 million</strong> overpayment on its own (Cohen Milstein). That theory was later set aside; as the case moved toward a 2026 trial, plaintiffs instead argued that corporate-governance deficiencies and certain joint-venture agreements supported an overpayment of as much as <strong>$40 million</strong> (Radiology Business; Envision Radiology).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The litigation ran five years. A motion to compel arbitration was denied in 2022; the Tenth Circuit ruled in February 2023 that the ESOP plan's arbitration clause could not be used to force individual arbitration of claims brought on behalf of the plan as a whole, and the Supreme Court declined to hear an appeal that October. The class was certified in January 2025, and the parties reached a settlement in principle in late October 2026, on the eve of a scheduled bench trial (Cohen Milstein).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Under the settlement, the total is <strong>$12 million</strong>, but Envision Radiology itself will pay or indemnify no more than <strong>$5 million</strong> of that; the independent trustee and the founders/directors cover the remainder. Plaintiffs' counsel may separately seek up to $4 million in fees and $1.2 million in expense reimbursement, subject to court approval, and the deal carries no admission of wrongdoing — the defendants maintain the ESOP participants did not suffer a loss (Envision Radiology). For context on how the stock actually performed: Envision shares were valued at $349.60 at the end of 2017 and $3,276.00 at the end of 2025, putting the company's equity value at roughly $327.6 million — an outcome the settling defendants point to as evidence the original price wasn't a bad deal for the plan (Radiology Business).
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why ESOPs get pitched as the anti-PE path
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The appeal is straightforward. In a private-equity buyout, an outside investor typically takes a controlling equity stake and board seats, and sets the strategic and financial agenda — the arrangement radiology groups have been trying to avoid by <Link to="/blog/radiology-private-equity-stay-independent/" className="text-xaid-blue-strong underline underline-offset-2">staying independent</Link> or <Link to="/blog/radiology-groups-share-infrastructure-stay-independent/" className="text-xaid-blue-strong underline underline-offset-2">pooling infrastructure instead of selling</Link>. An ESOP offers a third option: the practice sells stock into a trust for its own employees, generating liquidity for retiring or founding physicians without handing control to an outside buyer.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's close to the rationale Real Radiology, a 115-physician Omaha teleradiology group, gave when it converted to employee ownership in December 2026 — selling 49% of the company into an ESOP trust while its two founders kept their stake, specifically to remain "physician-led" rather than sell into a private-equity platform (<a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-economics/115-physician-teleradiology-firm-opts-employee-ownership-instead-private-equity" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>). It's a real and growing alternative — but the Envision case shows it isn't a risk-free one.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The fiduciary-duty risk that's specific to ESOPs
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                A private-equity sale is a negotiated, arm's-length transaction; once it closes and reps-and-warranties liability runs out, selling physicians generally have no ongoing statutory duty tied to the price. An ESOP sale is different: because the buyer is a retirement plan, ERISA imposes a fiduciary duty on whoever controls the transaction — the trustee, and often the officers and directors who hire that trustee — to ensure the plan doesn't pay more than "adequate consideration." That duty doesn't expire at closing. It's the theory the Envision plaintiffs litigated for five years, and it's why the defendants named in the case were the trustee and directors rather than the company.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Envision is not an isolated event. Across all industries, plaintiffs' firms filed <strong>14</strong> new ESOP class actions in 2025 alone, every one of them alleging either improper stock valuation or an insider benefiting from the transaction; that same year saw 11 ESOP lawsuit settlements ranging from $450,000 to $84 million (<a href="https://www.dandodiary.com/2026/02/articles/erisa/guest-post-the-state-of-erisa-fiduciary-litigation-in-2025/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">D&amp;O Diary</a>). On the regulatory side, the Department of Labor ran a dedicated ESOP National Enforcement Project from 2005 until it was formally ended on January 15, 2026; a Field Assistance Bulletin issued that April narrowed future ESOP investigations to cases of "egregious conduct or significant harm" rather than ordinary disagreements over valuation methodology (<a href="https://www.faegredrinker.com/en/insights/publications/2026/5/thinking-esops-department-of-labor-identifies-new-enforcement-priorities" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Faegre Drinker</a>). In other words: federal enforcement is pulling back, but the private ERISA plaintiffs' bar that brought the Envision case is not slowing down.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of this means an ESOP is a bad structure for a radiology practice — Envision's stock went on to appreciate 837% over eight years, and the settling parties still deny any participant actually lost money. It means the valuation and governance work has to be done carefully up front, because the legal exposure for getting it wrong falls personally on the people who approve the deal, for years afterward.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">
                ESOP vs private-equity buyout: where the risk sits
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Risk factor</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">ESOP sale</th>
                      <th className="py-3 text-[#0D0D0D] font-medium">Private-equity buyout</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Who sets the price', 'Independent trustee + hired appraiser, often selected by the seller', 'Negotiated, often with competing bidders'],
                      ['Ongoing fiduciary exposure', 'Yes — ERISA duty attaches to trustee, officers, directors; years-long', 'Limited once reps-and-warranties liability runs out'],
                      ['Litigation base rate', '14 new ESOP class actions industry-wide in 2025 (valuation/insider-benefit claims)', 'Disputes typically contract or earnout-based, not ERISA'],
                      ['Governance control', 'Physicians can retain board control; stock held in trust for employees', 'Investor typically takes board seats and sets strategy'],
                      ['Liquidity timing', 'Often phased; repurchase obligation funded over years from cash flow', 'Often upfront cash at close plus rollover equity'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        <td className="py-3 pr-4 text-[#0D0D0D] font-medium">{row[0]}</td>
                        <td className="py-3 pr-4 text-[#666] font-light">{row[1]}</td>
                        <td className="py-3 text-[#666] font-light">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A due-diligence checklist for groups weighing an ESOP
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Who picks and pays the trustee',
                    desc: "The independent trustee is the fiduciary who approves the price — and the named defendant if it goes wrong. Ask how the trustee firm is selected, whether it has prior ESOP litigation on its record, and whether its fee structure creates any incentive to close quickly.",
                  },
                  {
                    title: 'One price, not two',
                    desc: "Envision's original complaint turned on the plan paying two different per-share prices in a single transaction. A single, consistently applied valuation methodology for all shares in the deal removes that specific fact pattern.",
                  },
                  {
                    title: 'How growth assumptions were built into the appraisal',
                    desc: 'Overvaluation claims usually come down to whether the appraiser used realistic or inflated growth projections for the practice. Ask for the valuation methodology and compare it against the group\'s actual multi-year performance, not aspirational targets.',
                  },
                  {
                    title: 'The repurchase obligation',
                    desc: "An ESOP has to buy back shares from employees who leave or retire, funded out of future practice cash flow. Model that liability the same way you'd model acquisition debt — it's a real, growing claim on the practice's margin.",
                  },
                  {
                    title: 'Fiduciary liability insurance and indemnification',
                    desc: 'Confirm what coverage protects the physicians and board members who approve the sale, and for how long — the Envision case shows that exposure can surface years after closing.',
                  },
                  {
                    title: "Don't rely on arbitration to cap the risk",
                    desc: "Plan documents often include arbitration clauses meant to keep disputes out of court and out of class actions. The Tenth Circuit's ruling in the Envision case held that such a clause couldn't force arbitration of claims brought on behalf of the plan as a whole — so it isn't a substitute for getting the valuation right in the first place.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where this fits for groups weighing either path
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Neither an ESOP nor a PE sale is required to fix the problem that pushes groups toward a sale in the first place: not enough reading capacity to keep up with volume. Adding AI-drafted, radiologist-reviewed reports is a margin and throughput lever that doesn't touch ownership at all — xAID's in-house radiologist reviews every preliminary report before it reaches the practice ready-to-sign, so a group can expand capacity while it works through the ESOP-vs-PE decision on its own timeline, rather than under pressure from a capacity shortfall.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What did the Envision Radiology ESOP lawsuit allege?',
                    a: "Filed in 2021 as Harrison v. Envision Management Holding, Inc. Board of Directors, plaintiffs alleged that the trustee and other fiduciaries breached ERISA duties when the ESOP bought 100% of Envision's stock for $177 million in 2017. An early theory pointed to two different per-share prices paid in the same transaction; as the case neared its 2026 trial date, plaintiffs argued governance deficiencies and joint-venture terms supported an overpayment of as much as $40 million.",
                  },
                  {
                    q: "How much did Envision's ESOP lawsuit settle for, and who pays?",
                    a: 'The parties agreed to a $12 million settlement, reached on the eve of trial in October 2026 and announced that December, subject to court approval. Envision Radiology itself was not a defendant and will pay or indemnify no more than $5 million of the total; the independent ESOP trustee and the company\'s founders and directors cover the rest. The settlement includes no admission of wrongdoing.',
                  },
                  {
                    q: 'Why do radiology groups consider an ESOP instead of selling to private equity?',
                    a: 'An ESOP lets selling physicians cash out some equity while keeping day-to-day and strategic control, because the stock sits in a trust for employees rather than with an outside investor who typically takes board seats. Real Radiology, a 115-physician Omaha teleradiology group, converted to employee ownership in December 2026 — selling 49% into an ESOP trust while its two founders kept their stake — specifically to stay physician-led rather than sell to a private-equity platform.',
                  },
                  {
                    q: 'What should a radiology group check before an ESOP sale?',
                    a: "Key due-diligence items include who selected and pays the independent trustee and that firm's litigation history, whether the appraisal used a single consistent share price, how the repurchase obligation to departing employees will be funded as the practice ages, what fiduciary-liability insurance covers the board members approving the deal, and whether the plan document's arbitration clause would actually hold up — a federal appeals court ruled Envision's did not bind ERISA breach-of-fiduciary-duty claims brought on behalf of the plan.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/legal-news/envision-radiology-employee-stock-ownership-lawsuit-settles-12-million" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, <a href="https://www.cohenmilstein.com/case-study/envision-management-holding-inc-esop-litigation/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Cohen Milstein</a>, <a href="https://www.envrad.com/envision-radiology-esop-settlement/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Envision Radiology</a>, <a href="https://www.dandodiary.com/2026/02/articles/erisa/guest-post-the-state-of-erisa-fiduciary-litigation-in-2025/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">D&amp;O Diary</a>, <a href="https://www.faegredrinker.com/en/insights/publications/2026/5/thinking-esops-department-of-labor-identifies-new-enforcement-priorities" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Faegre Drinker</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Add reading capacity without selling equity"
          sub="Whichever ownership path a group chooses, AI-drafted, radiologist-reviewed reports are a margin lever that doesn't touch control. Try it on 5 free studies."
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
              <Link to="/blog/radiology-private-equity-stay-independent/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Radiology and Private Equity: How Independent Groups Can Stay Independent</div>
              </Link>
              <Link to="/blog/radiology-groups-share-infrastructure-stay-independent/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Practice Management</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Two Radiology Groups Just Built a Third Path Beyond a Sale</div>
              </Link>
              <Link to="/blog/radiology-practice-consolidation-wait-times/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Practice Management</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">A Hospital Bought a Radiology Practice. Wait Times Got Worse.</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default RadiologyEsopVsPrivateEquityDueDiligence;
