import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const TeleradiologistMultiStateIncomeTax = () => {
  const post = {
    title: 'The Hidden Tax Risk in Remote Radiology Staffing',
    dateIso: '2026-12-04',
    date: 'December 4, 2026',
    category: 'Market & Policy',
    readingTime: 7,
    description: "California is asking its Supreme Court to let it tax a Texas teleradiologist who never set foot in the state. The case shows how much multi-state tax and licensing risk sits inside a distributed 1099 reading workforce.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>The Hidden Tax Risk in Remote Radiology Staffing | xAID</title>
        <meta name="description" content="California wants its Supreme Court to tax a Texas teleradiologist who never worked in-state — a test case for multi-state tax risk in remote reading." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="The Hidden Tax Risk in Remote Radiology Staffing | xAID" />
        <meta property="og:description" content="California wants its Supreme Court to tax a Texas teleradiologist who never worked in-state — a test case for multi-state tax risk in remote reading." />
        <meta property="og:url" content="https://xaid.ai/blog/teleradiologist-multi-state-income-tax" />
        <link rel="canonical" href="https://xaid.ai/blog/teleradiologist-multi-state-income-tax/" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="The Hidden Tax Risk in Remote Radiology Staffing | xAID" />
        <meta name="twitter:description" content="California wants its Supreme Court to tax a Texas teleradiologist who never worked in-state — a test case for multi-state tax risk in remote reading." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/teleradiologist-multi-state-income-tax" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/teleradiologist-multi-state-income-tax",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "teleradiologist multi-state income tax, California Franchise Tax Board radiologist, teleradiology 1099 contractor risk, remote radiology staffing tax exposure, Garcia-Rojas v Franchise Tax Board"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is the California teleradiologist income tax case about?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "California's Franchise Tax Board is asking the state Supreme Court to let it collect income tax from Dr. Xavier Garcia-Rojas, a Texas-based teleradiologist who read imaging studies for California facilities from a home workstation in Texas. A California Court of Appeal ruled in his favor in May 2026, finding that a sole proprietor performing one activity cannot be a 'unitary business' subject to the state's apportionment rules. The Franchise Tax Board filed its opening brief asking the Supreme Court to reverse that ruling on December 3, 2026."
              }
            },
            {
              "@type": "Question",
              "name": "Does a teleradiologist owe income tax in every state where they read scans remotely?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on each state's sourcing and nexus rules, which vary and are actively being litigated. The Court of Appeal in Garcia-Rojas held that income is generally sourced to where the labor is physically performed, not where the client or patient is located — but California's Franchise Tax Board is contesting that outcome, and other states can take different positions. This is a live legal question, not settled law, and radiologists or staffing companies with multi-state contractor networks should get state-specific tax and licensing advice rather than assume one ruling settles it everywhere."
              }
            },
            {
              "@type": "Question",
              "name": "Why does this case matter for teleradiology companies and imaging centers, not just one radiologist?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Any staffing model built on a large network of independent-contractor radiologists reading for clients across many states carries the same structural exposure Garcia-Rojas has spent years litigating: a state tax agency asserting that remote, out-of-state work is taxable there, plus separate state medical licensing obligations layered on top. Even a radiologist who ultimately wins, as Garcia-Rojas did at the Court of Appeal, can face years of audits, an assessment paid under protest, and an appeal all the way to a state Supreme Court."
              }
            },
            {
              "@type": "Question",
              "name": "How does xAID's model differ from a sprawling 1099 teleradiology contractor network?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "xAID keeps the reviewing relationship centralized and in-house — an in-house radiologist reviews every preliminary before the client's reading radiologist signs the final — rather than built on a large, distributed network of independent-contractor radiologists each individually reading across many states, which is the structure at the center of the multi-state tax exposure described in the Garcia-Rojas case."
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
              The hidden tax risk in remote radiology staffing<br />
              <span className="text-white/60">California just took it to the state Supreme Court</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A Texas radiologist who never worked a day in California is fighting the state's Franchise Tax Board over income tax on reads he made from his own home. He won on appeal — and California just asked its Supreme Court to reverse that win. Every buyer staffing a distributed reading workforce should understand why.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '$48K', label: 'Paid under protest', sub: 'in taxes, penalties and interest before suing for a refund' },
            { stat: '2018–2020', label: 'Tax years in dispute', sub: 'the period California assessed' },
            { stat: 'May 2026', label: 'Court of Appeal ruling', sub: 'in the teleradiologist\'s favor' },
            { stat: 'Dec 3, 2026', label: 'FTB\'s Supreme Court brief', sub: 'asking the ruling be reversed' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What's actually happening in <em>Garcia-Rojas v. Franchise Tax Board</em>
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Dr. Xavier Garcia-Rojas is a Texas-based radiologist who read imaging studies under contract with StatRad, a San Diego teleradiology company, between 2018 and 2020. He worked from a home workstation in Texas, <a href="https://radiologybusiness.com/topics/healthcare-management/legal-news/california-appeals-its-supreme-court-seeking-charge-income-taxes-out-state-teleradiologist" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">never traveled to California, and never saw a California patient in person</a>, according to <em>Radiology Business</em>'s coverage of the case. California's Franchise Tax Board nonetheless asked him and his wife to file a California return in 2019, and ultimately assessed roughly <strong>$48,000</strong> in <a href="https://www.radfyi.org/remote-rad-wins-in-california-tax-ruling/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">taxes, penalties and interest</a>, which Garcia-Rojas paid under protest before suing for a refund.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The Franchise Tax Board's theory wasn't a simple nexus argument — it was the "unitary business" doctrine, a concept built for multistate corporations with multiple commonly owned, integrated entities. Applied here, the state argued Garcia-Rojas's solo reading practice and his California-facing work could be combined and apportioned as if he ran an integrated multistate enterprise. A California Court of Appeal rejected that in a <a href="https://www4.courts.ca.gov/opinions/archive/A172054.PDF" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">published opinion on May 1, 2026</a>: a sole proprietor performing a single activity — interpreting medical images — isn't a unitary business, because a unitary business requires two or more integrated entities under common ownership, something one person's solo practice structurally cannot be. The ruling also narrowed a controversial 2019 precedent, <em>Bindley</em>, that had let the Franchise Tax Board apply unitary-business reasoning to self-employed, entirely-out-of-state taxpayers simply because their customers were in California.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That should have been the end of it. It isn't. The California Supreme Court agreed in September 2026 to hear the case, taking up the question of <a href="https://www.horvitzlevy.com/supreme-court-will-hear-a-nonresident-tax-case-conference-recap-part-ii/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">whether a nonresident's sole proprietorship can be a "unitary business"</a> at all. On December 3, 2026, the Franchise Tax Board filed its opening brief asking the justices to reverse the Court of Appeal and restore California's ability to tax Garcia-Rojas's Texas-based reads — a filing <a href="https://news.bloombergtax.com/daily-tax-report-state/california-urges-justices-to-allow-taxation-of-texas-radiologist-9" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Bloomberg Tax reported</a> the same week. Attorneys for Garcia-Rojas, Bradley R. Marsh and Jennifer A. Vincent of Greenberg Traurig, called the appellate win a decision that "reinforces important limits on California's ability to stretch the unitary business doctrine beyond its intended scope," <a href="https://www.gtlaw.com/en/news/2026/05/press-releases/greenberg-traurig-secures-appellate-victory-for-texas-radiologist-in-california-income-tax-dispute" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">according to their firm's press release</a>. The dispute is now almost three years old, and it still isn't resolved.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why one radiologist's tax bill is an industry-wide signal
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Garcia-Rojas is a single contractor. But the exposure in this case is structural, not personal — it follows the shape of the business, not the individual. Any staffing model built on a wide network of independent-contractor radiologists, each individually reading studies for clients spread across dozens of states, carries the same two layers of risk this case illustrates:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'State income tax nexus and sourcing',
                    desc: "Where income is 'earned' for tax purposes — the contractor's desk, or the state where the client and patient sit — is an unsettled, state-by-state question. California lost at the Court of Appeal but is still litigating; nothing stops another state's tax agency from trying a similar theory, or California's Supreme Court from reviving this one.",
                  },
                  {
                    title: 'State medical licensing',
                    desc: "Separately from tax, most states require a reading radiologist to hold a license in the state where the patient is located — so a distributed contractor network reading across dozens of states means maintaining, renewing, and defending dozens of individual licenses, on top of whatever each state decides about tax nexus.",
                  },
                  {
                    title: 'The cost of winning, not just losing',
                    desc: "Garcia-Rojas won at the Court of Appeal and may still lose at the Supreme Court. Either way, the cost already includes years of audit, a five-figure assessment paid up front, and appellate litigation — a cost structure that scales with the number of contractors and states a staffing model touches.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The exposure isn't unique to radiology. A tax-advisory analysis of the ruling noted that the same unitary-business theory, if it had held, could reach <a href="https://reedcorp.tax/helpful-guides/california/california-ftb-unitary-doctrine-remote-professionals-april-2026/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">any remote professional serving California clients</a> — consultants, attorneys, fractional executives, telehealth physicians — and estimated that a non-resident earning $200,000 a year from California clients could face on the order of $9,000–$18,000 in additional state tax exposure under that theory, before compliance costs. Radiology just happens to be the test case, because teleradiology is one of the oldest and largest distributed-contractor professional-services models in the country.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Comparing the exposure across staffing models
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Not every remote-reading arrangement carries the same structural exposure. The relevant variable is how many independent, individually taxed and individually licensed readers a model depends on, spread across how many states:
              </p>
              <div className="table-scroll table-scroll--light overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Staffing model</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Who reads</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium">Multi-state tax/licensing exposure</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] font-light">National 1099 contractor network</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Dozens to hundreds of independent-contractor radiologists, each billing clients across many states</td>
                      <td className="py-3 pr-4 text-[#444] font-light">High — each contractor is individually exposed to state-by-state sourcing and nexus questions, plus a separate medical license per state read</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] font-light">Locum tenens / rotating coverage</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Radiologists on short, rotating in-state assignments, sometimes with remote days mixed in</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Moderate — licensing is usually obtained per assignment, but hybrid remote/on-site weeks complicate income sourcing</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-[#444] font-light">AI-drafted report, in-house-coordinated review</td>
                      <td className="py-3 pr-4 text-[#444] font-light">An in-house reviewing radiologist plus the client's own locally licensed reading radiologist, who signs</td>
                      <td className="py-3 pr-4 text-[#444] font-light">Lower — the diagnostic footprint doesn't scale by adding more individually taxed, individually licensed contractors in new states</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mb-8">
                This is a structural comparison, not tax or legal advice. State tax nexus and medical licensing rules vary by state and are actively being litigated, as this case shows — any organization evaluating a specific staffing arrangement should get state-specific counsel.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where this leaves imaging centers and teleradiology buyers
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The practical takeaway for anyone buying reading capacity isn't that 1099 teleradiology networks are illegal or doomed — Garcia-Rojas is, for now, winning. It's that the multi-state tax and licensing questions baked into a distributed contractor workforce are live, contested, and expensive to resolve, even when the contractor is ultimately vindicated. That's a cost and a risk that eventually gets priced into what a staffing vendor charges, or into how exposed a buyer is if a state tax agency goes after a vendor's contractor base the way California went after Garcia-Rojas. AI-assisted CT reporting changes that calculus by design: the AI produces a structured draft, an in-house radiologist reviews every preliminary, and the report reaches the client ready-to-sign by their own reading radiologist — a model that keeps the reviewing relationship centralized rather than dependent on recruiting and retaining an ever-larger bench of individually contracted, individually licensed readers in every state a client operates in.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is the California teleradiologist income tax case about?',
                    a: "California's Franchise Tax Board is asking the state Supreme Court to let it collect income tax from Dr. Xavier Garcia-Rojas, a Texas-based teleradiologist who read imaging studies for California facilities from a home workstation in Texas. A California Court of Appeal ruled in his favor in May 2026, finding that a sole proprietor performing one activity cannot be a 'unitary business' subject to the state's apportionment rules. The Franchise Tax Board filed its opening brief asking the Supreme Court to reverse that ruling on December 3, 2026.",
                  },
                  {
                    q: 'Does a teleradiologist owe income tax in every state where they read scans remotely?',
                    a: "It depends on each state's sourcing and nexus rules, which vary and are actively being litigated. The Court of Appeal in Garcia-Rojas held that income is generally sourced to where the labor is physically performed, not where the client or patient is located — but California's Franchise Tax Board is contesting that outcome, and other states can take different positions. This is a live legal question, not settled law, and radiologists or staffing companies with multi-state contractor networks should get state-specific tax and licensing advice rather than assume one ruling settles it everywhere.",
                  },
                  {
                    q: 'Why does this case matter for teleradiology companies and imaging centers, not just one radiologist?',
                    a: "Any staffing model built on a large network of independent-contractor radiologists reading for clients across many states carries the same structural exposure Garcia-Rojas has spent years litigating: a state tax agency asserting that remote, out-of-state work is taxable there, plus separate state medical licensing obligations layered on top. Even a radiologist who ultimately wins, as Garcia-Rojas did at the Court of Appeal, can face years of audits, an assessment paid under protest, and an appeal all the way to a state Supreme Court.",
                  },
                  {
                    q: "How does xAID's model differ from a sprawling 1099 teleradiology contractor network?",
                    a: "xAID keeps the reviewing relationship centralized and in-house — an in-house radiologist reviews every preliminary before the client's reading radiologist signs the final — rather than built on a large, distributed network of independent-contractor radiologists each individually reading across many states, which is the structure at the center of the multi-state tax exposure described in the Garcia-Rojas case.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/legal-news/california-appeals-its-supreme-court-seeking-charge-income-taxes-out-state-teleradiologist" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, <a href="https://radiologybusiness.com/topics/healthcare-management/legal-news/texas-based-teleradiologist-wins-court-battle-over-california-income-taxes" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business (prior ruling coverage)</a>, <a href="https://news.bloombergtax.com/daily-tax-report-state/california-urges-justices-to-allow-taxation-of-texas-radiologist-9" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Bloomberg Tax</a>, the <a href="https://www4.courts.ca.gov/opinions/archive/A172054.PDF" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">California Court of Appeal opinion (Case No. A172054)</a>, <a href="https://www.horvitzlevy.com/supreme-court-will-hear-a-nonresident-tax-case-conference-recap-part-ii/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Horvitz &amp; Levy</a>, <a href="https://www.gtlaw.com/en/news/2026/05/press-releases/greenberg-traurig-secures-appellate-victory-for-texas-radiologist-in-california-income-tax-dispute" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Greenberg Traurig</a>, <a href="https://www.radfyi.org/remote-rad-wins-in-california-tax-ruling/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">RadFYI</a>, and <a href="https://reedcorp.tax/helpful-guides/california/california-ftb-unitary-doctrine-remote-professionals-april-2026/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Reed Corp Tax</a>. Figures are rounded as reported. This article is informational and is not tax or legal advice.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Scale reading capacity without scaling contractor-state exposure"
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
              <Link to="/blog/remote-radiology-reading-throughput-bottleneck/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Workflow &amp; Throughput</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Remote Radiology Reading Hit 71%. The Bottleneck Moved to Throughput</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default TeleradiologistMultiStateIncomeTax;
