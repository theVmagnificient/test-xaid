import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const EsopFinancingRadiologyPracticeAiMargin = () => {
  const post = {
    title: 'An ESOP Still Has to Be Paid For. Here’s What Makes the Math Work',
    dateIso: '2026-12-19',
    date: 'December 19, 2026',
    category: 'Practice Management',
    readingTime: 8,
    description: "Real Radiology sold 49% to an ESOP trust, not private equity. How leveraged ESOP financing works, and why AI-cut reporting costs make the debt payments pencil out.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>ESOP Financing in Radiology: Why AI Margin Matters | xAID</title>
        <meta name="description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="ESOP Financing in Radiology: Why AI Margin Matters | xAID" />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content="https://xaid.ai/blog/esop-financing-radiology-practice-ai-margin" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ESOP Financing in Radiology: Why AI Margin Matters | xAID" />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <link rel="canonical" href="https://xaid.ai/blog/esop-financing-radiology-practice-ai-margin/" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/esop-financing-radiology-practice-ai-margin" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/esop-financing-radiology-practice-ai-margin",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "employee stock ownership plan radiology practice, ESOP financing radiology, leveraged ESOP radiology group, radiology private equity alternative, AI radiology reporting cost"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Does an ESOP actually raise capital for a radiology practice, or is it just an ownership label change?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It raises real capital. In a leveraged ESOP, the company (or the ESOP trust itself) borrows money — typically from a bank, a seller note from the selling owners, or both — and uses it to buy the shares. The selling owners get paid, the same way they would in a private equity sale. The difference is who ends up holding the obligation: in an ESOP, the company carries the debt on its own balance sheet and repays it over time with tax-deductible contributions, rather than handing a PE firm an equity stake and a board seat in exchange for the capital."
              }
            },
            {
              "@type": "Question",
              "name": "What did Real Radiology actually do, and how is it different from a private equity recap?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Real Radiology, a 115-physician teleradiology group founded in 2013 and based in Omaha, Nebraska, announced on December 17, 2026 that its two physician owners sold 49% of the company into an employee stock ownership trust rather than taking private equity investment. President Leon Thomas said the structure lets the practice pursue growth “without having to go down the private equity route,” adding that the owners had been through PE transactions before and decided it “wasn't aligned with our mission.” Unlike a PE recap, the 49% stake stays inside a trust for employees rather than transferring to an outside fund with a multi-year exit timeline."
              }
            },
            {
              "@type": "Question",
              "name": "Why does an ESOP conversion create pressure to cut operating costs, the same way a PE recap does?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Because the loan used to buy out the selling owners still has to be serviced every year, regardless of case volume or reimbursement swings. A PE recap monetizes the practice's future profit growth for an outside fund; an ESOP's debt service is instead repaid out of the practice's own future operating cash flow, with the tax-deductible contributions and share allocations landing inside the company. Either way, the fixed repayment obligation means the practice needs an operating lever that expands margin without cutting into the compensation or quality that make it worth working for in the first place."
              }
            },
            {
              "@type": "Question",
              "name": "How does AI-assisted reporting fit into financing an ESOP for a radiology or teleradiology group?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Reporting labor is the largest controllable cost line in a reading-heavy practice, so compressing the time it takes to produce a report draft is one of the few levers that improves margin without adding headcount or cutting staff pay. A 2026 prospective real-world study in the Journal of Medical Internet Research found AI-assisted report generation cut median report generation time by 73.3% and mean turnaround time by 90.6% for chest radiographs. Real Radiology's own announcement said it plans to use its ESOP tax advantages to invest in technology that improves reading efficiency — the same throughput problem AI-assisted CT reporting is built to address, with the practice's own radiologist still reviewing and signing every report."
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
                Practice Management
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              An ESOP still has to be paid for.<br />
              <span className="text-white/60">Here's what makes the math work</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              Real Radiology's 49% ESOP sale is getting covered as an independence story. It's also a financing transaction — one that trades a private equity firm's capital for a loan the practice has to repay itself. That repayment obligation is where the operating-cost math starts to matter.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '49%', label: 'Of Real Radiology sold', sub: 'into the ESOP trust' },
            { stat: '115', label: 'Physicians at the practice', sub: 'Omaha, Nebraska' },
            { stat: '11.7%', label: 'US radiologists PE-employed', sub: 'up from 0.88% in 2013' },
            { stat: '73.3%', label: 'Report-time cut with AI', sub: 'real-world study, JMIR 2026' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What Real Radiology sold, and to whom
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On December 17, 2026, Omaha-based <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-economics/115-physician-teleradiology-firm-opts-employee-ownership-instead-private-equity" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Real Radiology — a 115-physician teleradiology firm founded in 2013 — announced it had become employee-owned through an Employee Stock Ownership Plan</a>. Under the deal, <a href="https://www.financialcontent.com/article/bizwire-2026-12-17-as-teleradiology-consolidates-real-radiology-goes-employee-owned" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">the practice's two physician co-owners sold 49% of the company into an employee stock ownership trust</a>, rather than selling a controlling stake to an outside private equity fund. The practice, which supports more than 375 client facilities, was founded and is still led by radiologists — co-founder and managing partner Dr. Jon Jaksha and medical director Dr. Mohammed Quraishi.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                President Leon Thomas described the motivation in plain capital-structure terms: the ESOP "creates an opportunity for us to position ourselves for growth without having to go down the private equity route," he said, adding that with the owners having personally gone through private equity transactions in the past, they "simply determined it wasn't aligned with our mission." Dr. Jaksha framed it as a deliberate break from the market's default path: "As more groups sell, we are taking a different path in radiology. The ESOP keeps Real Radiology independent, so physicians keep making the decisions, and it provides a better structure for management and long-term decision-making."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That framing — growth capital, not just a governance preference — is the detail worth sitting with. A 49% sale isn't a symbolic gesture; it's a real transaction that had to be financed, and whoever financed it has first claim on the practice's future cash flow until it's repaid.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                An ESOP is a loan, not a gift
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Most independence coverage treats an ESOP as the opposite of a private equity deal — keep control, don't sell out. Mechanically, the two are closer than that framing suggests. In a <a href="https://www.nceo.org/employee-ownership-faq/how-does-a-leveraged-esop-work" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">leveraged ESOP</a>, the company borrows money — from a bank, a seller note from the selling owners, or both — and lends it to the ESOP trust, which uses it to buy the shares from the sellers at an independently appraised price. The selling radiologists get paid in cash up front, the same way they would in a PE sale. What's different is what happens next: the company, not a PE firm, now owes that debt, and repays it over time with tax-deductible contributions to the ESOP, which the trust uses to pay down the loan. As the loan amortizes, shares are released from a suspense account and allocated into employees' individual accounts.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's the trade a practice is actually making. A PE sale converts equity into cash immediately and hands the growth upside — and the governance — to an outside fund with a three-to-five-year exit clock. An ESOP converts equity into a company-level debt obligation, repaid out of the practice's own future earnings via tax-advantaged contributions, with no outside fund and no forced exit timeline. Both deals raise real money for the sellers. The difference is who carries the repayment risk afterward — and for an ESOP, that's the practice itself, out of its own operating margin.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">
                Two ways to finance a radiology group's growth
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Deal</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Who provides the capital</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Who repays it</th>
                      <th className="py-3 text-[#0D0D0D] font-medium">Governance after close</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] font-light">Private equity recap</td>
                      <td className="py-3 pr-4 text-[#444] font-light">PE fund, in exchange for equity</td>
                      <td className="py-3 pr-4 text-[#444] font-light">No repayment — fund owns future upside directly</td>
                      <td className="py-3 text-[#444] font-light">PE-appointed board seats; 3–5-year exit plan</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-[#444] font-light">Leveraged ESOP</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Bank loan and/or seller note</td>
                      <td className="py-3 pr-4 text-[#444] font-light">The company, via tax-deductible contributions</td>
                      <td className="py-3 text-[#444] font-light">External trustee required; no outside board seats; open-ended</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The governance column is why ESOPs get covered as the independence-preserving choice, and that part is accurate: federal rules require an outside trustee to represent employees' interests and an independent appraisal to set share value, but they don't hand anyone outside the practice a board seat or a say in clinical or staffing decisions. The repayment column is the part that gets less attention — and it's the one that determines whether the deal actually works financially over the following five to ten years.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why the debt service forces a margin answer
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                A PE-backed group under margin pressure has an answer, even if it's not a popular one: the fund pushes for volume growth, overhead cuts, or standardized staffing ratios across its portfolio, because that's what generates the return it's contractually owed. An ESOP-owned practice faces a similar pressure for a different reason — the loan taken out to buy the 49% stake has a fixed amortization schedule, and the tax-deductible contributions used to service it come out of the same operating budget that pays salaries, benefits, and technology. Fail to generate enough margin, and the options are the ones an ESOP was supposed to avoid: slower hiring, compensation pressure, or stalling the very growth plan — Real Radiology has said it's targeting 30–35% annual growth and 50–60 new radiologist hires a year — that made the deal worth doing.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's the gap an ESOP doesn't close on its own. It changes who holds the equity and who's accountable for decisions; it doesn't change the fact that a reading-heavy practice's largest controllable cost is the labor required to produce reports, and that cost has to come down — or throughput has to go up — for the debt service to be survivable without squeezing the physicians the structure was built to keep.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Private equity's share keeps growing — which is the counterfactual an ESOP is competing against
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The reason this capital-structure question is live right now: private equity's radiology footprint has expanded quickly. A 2025 analysis in the <a href="https://ajronline.org/doi/10.2214/AJR.25.32738" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2"><em>American Journal of Roentgenology</em></a> found that PE firms acquired 151 U.S. radiology practices across 3,463 locations between 2013 and 2023, pushing the share of U.S. radiologists employed by PE-backed groups from 0.88% in 2013 to <strong>11.7%</strong> by 2023 — with Nevada (46.5%) and Arizona (44.2%) the most concentrated states. A separate count in the <a href="https://www.sciencedirect.com/science/article/abs/pii/S1546144025000717" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Journal of the American College of Radiology</a> tallied 113 corporate acquisitions of radiology practices and imaging centers between August 2013 and August 2024, most commonly targeting practices of 50–99 physicians — squarely the size band a 115-physician group sits in.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                ESOPs are an established financing tool outside radiology — the <a href="https://www.nceo.org/research/employee-ownership-by-the-numbers" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">National Center for Employee Ownership</a> counts more than 6,400 U.S. companies running one, covering 15.1 million participants and over $2 trillion in assets — but rarely applied to an independent radiology group until now. That track record elsewhere is also where the catch surfaces: ESOP participation is limited to W-2 employees, and most of Real Radiology's own physicians are classified as 1099 independent contractors, a common arrangement in teleradiology. The radiologists doing the reading that generates the revenue the loan is repaid from may not initially hold equity in the trust that owns 49% of the company they work for.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where AI-driven reporting throughput fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Real Radiology's own announcement pointed at this lever directly: the group said it plans to use the ESOP's tax advantages to invest in technology and growth initiatives that improve reading efficiency and optimize radiologist workloads — language that describes a throughput problem, not just a governance one. The debt service on a 49% buyout doesn't care whether the capital came from a bank or a PE fund; it still has to be paid from operating cash flow, and reporting labor is typically the single largest controllable line in that budget for a reading-heavy group.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                There's real evidence that AI-assisted drafting moves that number. A 2026 prospective, real-world study in the <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13575548/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Journal of Medical Internet Research</a> found that combining an AI-triaged worklist with AI-assisted report generation cut median report generation time for chest radiographs by <strong>73.3%</strong> (from 2 minutes to 0.53 minutes) and mean overall turnaround time by <strong>90.6%</strong>, across 1,054 studies read by eight board-certified radiologists. That's chest-radiograph evidence, not a CT-specific figure, but the mechanism generalizes to any modality where a structured first draft currently consumes the bulk of a radiologist's reading time: compress the draft, and a fixed radiologist headcount can carry more volume without a proportional rise in labor cost — exactly the margin an ESOP's debt service needs to come from somewhere other than headcount cuts or compensation pressure. This is the model AI CT reporting runs on: the AI produces a structured draft, xAID's in-house radiologist reviews every preliminary, and the report reaches the group's own reading radiologist <Link to="/how-ai-ct-reporting-works/" className="text-xaid-blue-strong underline underline-offset-2">ready-to-sign</Link> — added capacity without issuing new equity, taking on PE-style governance, or waiting on a multi-year ESOP buildout to fund the next round of hires.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Does an ESOP actually raise capital for a radiology practice, or is it just an ownership label change?',
                    a: "It raises real capital. In a leveraged ESOP, the company (or the ESOP trust itself) borrows money — typically from a bank, a seller note from the selling owners, or both — and uses it to buy the shares. The selling owners get paid, the same way they would in a private equity sale. The difference is who ends up holding the obligation: in an ESOP, the company carries the debt on its own balance sheet and repays it over time with tax-deductible contributions, rather than handing a PE firm an equity stake and a board seat in exchange for the capital.",
                  },
                  {
                    q: 'What did Real Radiology actually do, and how is it different from a private equity recap?',
                    a: "Real Radiology, a 115-physician teleradiology group founded in 2013 and based in Omaha, Nebraska, announced on December 17, 2026 that its two physician owners sold 49% of the company into an employee stock ownership trust rather than taking private equity investment. President Leon Thomas said the structure lets the practice pursue growth “without having to go down the private equity route,” adding that the owners had been through PE transactions before and decided it “wasn't aligned with our mission.” Unlike a PE recap, the 49% stake stays inside a trust for employees rather than transferring to an outside fund with a multi-year exit timeline.",
                  },
                  {
                    q: 'Why does an ESOP conversion create pressure to cut operating costs, the same way a PE recap does?',
                    a: "Because the loan used to buy out the selling owners still has to be serviced every year, regardless of case volume or reimbursement swings. A PE recap monetizes the practice's future profit growth for an outside fund; an ESOP's debt service is instead repaid out of the practice's own future operating cash flow, with the tax-deductible contributions and share allocations landing inside the company. Either way, the fixed repayment obligation means the practice needs an operating lever that expands margin without cutting into the compensation or quality that make it worth working for in the first place.",
                  },
                  {
                    q: 'How does AI-assisted reporting fit into financing an ESOP for a radiology or teleradiology group?',
                    a: "Reporting labor is the largest controllable cost line in a reading-heavy practice, so compressing the time it takes to produce a report draft is one of the few levers that improves margin without adding headcount or cutting staff pay. A 2026 prospective real-world study in the Journal of Medical Internet Research found AI-assisted report generation cut median report generation time by 73.3% and mean turnaround time by 90.6% for chest radiographs. Real Radiology's own announcement said it plans to use its ESOP tax advantages to invest in technology that improves reading efficiency — the same throughput problem AI-assisted CT reporting is built to address, with the practice's own radiologist still reviewing and signing every report.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-economics/115-physician-teleradiology-firm-opts-employee-ownership-instead-private-equity" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, <a href="https://www.financialcontent.com/article/bizwire-2026-12-17-as-teleradiology-consolidates-real-radiology-goes-employee-owned" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Real Radiology press release</a> (December 17, 2026), <a href="https://www.nceo.org/employee-ownership-faq/how-does-a-leveraged-esop-work" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">National Center for Employee Ownership</a>, <a href="https://ajronline.org/doi/10.2214/AJR.25.32738" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue"><em>American Journal of Roentgenology</em></a>, <a href="https://www.sciencedirect.com/science/article/abs/pii/S1546144025000717" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue"><em>Journal of the American College of Radiology</em></a>, and <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13575548/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue"><em>Journal of Medical Internet Research</em></a> (2026). Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Fund growth without selling equity or your board seat"
          sub="Add radiologist-reviewed, ready-to-sign reporting throughput — the margin lever an ESOP's debt service needs. Try it on 5 free studies."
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
              <Link to="/blog/how-to-choose-a-teleradiology-company/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Teleradiology</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">How to Choose a Teleradiology Company: A Buyer's Guide</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default EsopFinancingRadiologyPracticeAiMargin;
