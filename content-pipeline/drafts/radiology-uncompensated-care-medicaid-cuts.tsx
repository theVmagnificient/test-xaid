import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const RadiologyUncompensatedCareMedicaidCuts = () => {
  const post = {
    title: "Medicaid Cuts Could Spike Radiology's Uncompensated Care in 2027",
    dateIso: '2026-12-10',
    date: 'December 10, 2026',
    category: 'Policy & Reimbursement',
    readingTime: 7,
    description: "RBMA warns Medicaid cuts and expiring ACA subsidies could push radiology uncompensated care toward pre-ACA levels by 2027, straining practice margins.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Radiology Uncompensated Care: Medicaid Cuts Loom | xAID</title>
        <meta name="description" content="RBMA warns Medicaid cuts and expiring ACA subsidies could push radiology uncompensated care toward pre-ACA levels by 2027, straining practice margins." />
        <link rel="canonical" href="https://xaid.ai/blog/radiology-uncompensated-care-medicaid-cuts/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Radiology Uncompensated Care: Medicaid Cuts Loom | xAID" />
        <meta property="og:description" content="RBMA warns Medicaid cuts and expiring ACA subsidies could push radiology uncompensated care toward pre-ACA levels by 2027, straining practice margins." />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Radiology Uncompensated Care: Medicaid Cuts Loom | xAID" />
        <meta name="twitter:description" content="RBMA warns Medicaid cuts and expiring ACA subsidies could push radiology uncompensated care toward pre-ACA levels by 2027, straining practice margins." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/radiology-uncompensated-care-medicaid-cuts/" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/radiology-uncompensated-care-medicaid-cuts/",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "radiology uncompensated care, Medicaid cuts radiology, uncompensated care hospitals, radiology bad debt, RBMA Medicaid"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Why could Medicaid cuts increase uncompensated care for radiology practices?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Imaging is typically ordered and performed regardless of a patient's ability to pay. The Radiology Business Management Association (RBMA) says that as Medicaid work requirements and other provisions of the One Big Beautiful Bill Act, along with the expiration of enhanced ACA marketplace subsidies, push more people out of coverage, those patients will still seek care — often in hospital emergency departments — leaving radiology groups and hospitals to absorb more of the cost of the imaging they still have to read."
              }
            },
            {
              "@type": "Question",
              "name": "How many people are projected to lose health coverage?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "RBMA co-executive director Linda Wilgus said industry estimates point to more than 11 million people losing coverage from new Medicaid work requirements and related provisions, with the Congressional Budget Office separately projecting 11.8 million fewer people on Medicaid over the next decade under the law. Wilgus said the expiration of enhanced ACA subsidies could push another roughly 5 million out of marketplace coverage, a figure that lines up with outside estimates of a similar scale."
              }
            },
            {
              "@type": "Question",
              "name": "What happened to radiology uncompensated care after the ACA passed, and could it reverse?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Wilgus said the radiology group she managed before the ACA, which read for 18 hospitals including safety-net, critical-access and rural facilities, ran 8%-10% bad debt. After the ACA was fully implemented, that fell to 2%-3%, and lower collections costs added roughly $4 million to the group's bottom line. RBMA expects the opposite swing — rising bad debt and collections costs — heading into 2027 as coverage losses take effect."
              }
            },
            {
              "@type": "Question",
              "name": "What can radiology practices still control as uncompensated care rises?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "RBMA is urging practices to work with hospital partners now on intake processes and pathways to lower-cost settings. Beyond that, practices cannot control how many studies go unpaid, but they can control the cost of producing each report. As unpaid-study volume grows, reporting throughput — turnaround time and cost per report — becomes one of the few remaining levers to protect margin per study."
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
              Medicaid cuts could push radiology's uncompensated care<br />
              <span className="text-white/60">back toward pre-ACA levels</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              RBMA's co-executive director says coverage losses from the One Big Beautiful Bill Act and the expiring ACA subsidies could return radiology groups to the bad-debt levels many haven't managed since before 2010 — and that reporting throughput is one of the few levers left to protect margin per study.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '11.8M', label: 'Projected to lose Medicaid', sub: 'CBO, over the decade' },
            { stat: '~5M', label: 'More from ACA subsidy loss', sub: 'RBMA estimate' },
            { stat: '8%–10%', label: 'Pre-ACA bad-debt rate', sub: 'one RBMA member’s group' },
            { stat: '$19B', label: 'Modeled uncompensated-care rise', sub: 'Urban Institute/RWJF, 2025' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A warning from someone who's seen this before
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Speaking with <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/medicaid-cuts-could-create-growing-uncompensated-care-challenge-radiology-practices" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a> at RSNA 2026 in Chicago, Linda Wilgus, co-executive director of the Radiology Business Management Association (RBMA), said radiology practices could face a significant increase in uncompensated care in 2027 as provisions of the <a href="https://www.congress.gov/bill/119th-congress/house-bill/1/text" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">One Big Beautiful Bill Act</a> reduce Medicaid coverage and Affordable Care Act insurance subsidies expire.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                She isn't speculating from a spreadsheet. "I managed a radiology group prior to the passage of the Affordable Care Act. We read for 18 hospitals, and many of them were safety net hospitals, critical access hospitals, and rural facilities," Wilgus said. "We ran between 8%–10% bad debt, and that's a real number of uncompensated care. Once the ACA passed and it was fully implemented, our bad debt, our uncompensated care, went down to 2%–3%."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Lower bad debt wasn't the only win. Billing costs fell another roughly 2 percentage points because the group no longer had to spend resources chasing patients for payment — a swing Wilgus put at about $4 million to the organization's bottom line. Under OBBBA's provisions, she "fully expects radiology groups to see an opposite swing into monetary losses and increased collections costs in 2027."
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The coverage math
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                "The thought leaders in our industry estimate that over 11 million people will lose coverage because of the new work requirements and the other regulations that were in the One Big Beautiful Bill Act," Wilgus said. "So, it's going to be very, very important, especially for radiologists that are hospital-based."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That figure tracks with outside projections. The nonpartisan <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/rbma-shares-concerns-over-major-medicaid-cut-impacts" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Congressional Budget Office estimates 11.8 million people will lose Medicaid coverage</a> over the next decade under the law, part of <a href="https://www.cbpp.org/research/health/by-the-numbers-harmful-republican-megabill-will-take-health-coverage-away-from" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">more than $900 billion in federal Medicaid spending reductions</a> over the same period, with CBO separately estimating that the law's new work-reporting requirements alone will cause 5.3 million people to lose Medicaid and become uninsured by 2034.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Wilgus said the expiration of enhanced ACA marketplace subsidies could strip coverage from another 5 million individuals. Independent estimates land in the same range: a <a href="https://www.forbes.com/sites/katharinabuchholz/2026/06/12/aca-subsidy-expiration-enrollment-drop/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Forbes analysis citing KFF data</a> similarly projects marketplace enrollment dropping by roughly 5 million once the enhanced credits lapse. For radiology specifically, Wilgus said the impact could be particularly significant because imaging services are often provided regardless of a patient's ability to pay.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why the hit lands in the emergency department first
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Wilgus said patients who lose insurance coverage won't stop seeking care — they'll increasingly rely on hospital emergency departments rather than primary care physicians. RBMA's expectation is that this shifts the mix toward more acute, more complex presentations, raising demand for diagnostic imaging while also raising the amount of uncompensated care that hospitals and radiology groups must absorb on exams they still have to read.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                A separate modeling exercise gives a sense of scale, if not a precise forecast. An <a href="https://www.rwjf.org/en/insights/our-research/2025/03/hospital-revenue-losses-and-increased-uncompensated-care-if-medicaid-funding-is-cut.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Urban Institute analysis published by the Robert Wood Johnson Foundation</a> found that if all 41 Medicaid-expansion states ended their expansion programs in response to reduced federal funding, nationwide uncompensated-care costs would rise by nearly $19 billion in a single year, with hospitals alone absorbing $6.3 billion of that increase. It's a different trigger than OBBBA's work requirements, but it's the same mechanism Wilgus is describing: lost coverage converts into unpaid care, and hospitals and the specialties that serve them — radiology among the largest by volume — pick up a disproportionate share.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                "Going into 2027, we are going to have more patients without the ability to pay than we've seen in a long time," Wilgus said. She noted that many current radiology practice leaders weren't in management before the ACA took effect in 2010 and may have no firsthand experience running a practice through sustained high uncompensated care.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Pre-ACA vs. post-ACA vs. what RBMA expects for 2027
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] font-medium text-sm">Period</th>
                      <th className="py-3 px-4 text-[#0D0D0D] font-medium text-sm">Bad debt / uncompensated care</th>
                      <th className="py-3 pl-4 text-[#0D0D0D] font-medium text-sm">Driver</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#666] text-[14px] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Before 2010 (pre-ACA)</td>
                      <td className="py-3 px-4">8%–10%, per Wilgus's group reading for 18 safety-net, critical-access and rural hospitals</td>
                      <td className="py-3 pl-4">High uninsured rate; no Medicaid expansion</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Post-ACA implementation</td>
                      <td className="py-3 px-4">2%–3% for the same group; billing costs also fell, a roughly $4M swing</td>
                      <td className="py-3 pl-4">Medicaid expansion, ACA marketplace coverage</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">2027 (projected)</td>
                      <td className="py-3 px-4">RBMA expects a reversal toward higher bad debt and collections costs</td>
                      <td className="py-3 pl-4">OBBBA Medicaid work requirements; ACA subsidy expiration</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The table isn't a precise prediction of where 2027 lands — RBMA hasn't published a projected percentage — but it shows the range a specialty that absorbed this exact shock once before is bracing to revisit.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What RBMA is telling practices to do now
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                RBMA is launching an educational campaign to help members understand the financial implications of the legislation. Wilgus is encouraging radiology practices to start working with hospital partners now, specifically to:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Re-examine patient intake',
                    desc: 'Review how patients are screened for coverage and charity-care eligibility at the point of scheduling, not after a study has already been read.',
                  },
                  {
                    title: 'Redirect to lower-cost settings where appropriate',
                    desc: 'Identify opportunities to route patients to community health facilities and outpatient imaging centers rather than hospital-based imaging, where the cost structure for an unpaid study is higher.',
                  },
                  {
                    title: 'Plan with hospital partners for non-payers',
                    desc: 'Determine in advance how the hospital intends to manage a rising share of patients who cannot pay, rather than renegotiating terms after bad debt has already climbed.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The lever that's still inside a practice's control
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                None of RBMA's recommended steps change how many studies go unpaid — that's set by coverage policy, not by any individual practice. What a practice can still control is the cost of producing each report. This is the same math behind <Link to="/blog/radiology-revenue-cycle-management/" className="text-xaid-blue-strong underline underline-offset-2">revenue-cycle pressure from denials and underpayments</Link> and behind <Link to="/blog/radiologist-pay-stagnation-2026/" className="text-xaid-blue-strong underline underline-offset-2">stagnating radiologist pay</Link>: when revenue per study is capped or falling — whether from fee-schedule pressure or from a growing share of studies that pay nothing at all — cost per report, not headcount, is the variable a group can actually move.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's where AI-assisted reporting fits: a structured, comprehensive draft generated for every study, with xAID's in-house radiologist reviewing every preliminary before it's delivered ready-to-sign to the client's reading radiologist. It doesn't change whether an ED read gets paid. It changes how much it costs the practice to produce that report in the first place — which is the one part of margin-per-study compression that isn't dictated by Congress or a state Medicaid agency.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Why could Medicaid cuts increase uncompensated care for radiology practices?',
                    a: "Imaging is typically ordered and performed regardless of a patient's ability to pay. RBMA says that as Medicaid work requirements and other provisions of the One Big Beautiful Bill Act, along with the expiration of enhanced ACA marketplace subsidies, push more people out of coverage, those patients will still seek care — often in hospital emergency departments — leaving radiology groups and hospitals to absorb more of the cost of the imaging they still have to read.",
                  },
                  {
                    q: 'How many people are projected to lose health coverage?',
                    a: 'RBMA co-executive director Linda Wilgus said industry estimates point to more than 11 million people losing coverage from new Medicaid work requirements and related provisions, with the Congressional Budget Office separately projecting 11.8 million fewer people on Medicaid over the next decade under the law. Wilgus said the expiration of enhanced ACA subsidies could push another roughly 5 million out of marketplace coverage, a figure that lines up with outside estimates of a similar scale.',
                  },
                  {
                    q: 'What happened to radiology uncompensated care after the ACA passed, and could it reverse?',
                    a: "Wilgus said the radiology group she managed before the ACA, which read for 18 hospitals including safety-net, critical-access and rural facilities, ran 8%-10% bad debt. After the ACA was fully implemented, that fell to 2%-3%, and lower collections costs added roughly $4 million to the group's bottom line. RBMA expects the opposite swing — rising bad debt and collections costs — heading into 2027 as coverage losses take effect.",
                  },
                  {
                    q: 'What can radiology practices still control as uncompensated care rises?',
                    a: 'RBMA is urging practices to work with hospital partners now on intake processes and pathways to lower-cost settings. Beyond that, practices cannot control how many studies go unpaid, but they can control the cost of producing each report. As unpaid-study volume grows, reporting throughput — turnaround time and cost per report — becomes one of the few remaining levers to protect margin per study.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/medicaid-cuts-could-create-growing-uncompensated-care-challenge-radiology-practices" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a> (Dave Fornell, Dec. 9, 2026), reporting comments from RBMA co-executive director Linda Wilgus. Coverage-loss figures corroborated by the <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/rbma-shares-concerns-over-major-medicaid-cut-impacts" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Congressional Budget Office, via Radiology Business</a>, the <a href="https://www.cbpp.org/research/health/by-the-numbers-harmful-republican-megabill-will-take-health-coverage-away-from" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Center on Budget and Policy Priorities</a>, and <a href="https://www.forbes.com/sites/katharinabuchholz/2026/06/12/aca-subsidy-expiration-enrollment-drop/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Forbes/KFF-based ACA enrollment analysis</a>. National uncompensated-care modeling from the <a href="https://www.rwjf.org/en/insights/our-research/2025/03/hospital-revenue-losses-and-increased-uncompensated-care-if-medicaid-funding-is-cut.html" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Urban Institute, published by the Robert Wood Johnson Foundation</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Control the one cost coverage policy can't touch"
          sub="Cost per report is the lever left when unpaid-study volume rises. See how AI-assisted CT reporting works, radiologist-reviewed on every preliminary."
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
              <Link to="/blog/radiologist-pay-stagnation-2026/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Labor Market</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">42% of Millennial Radiologists Say Pay Stagnated</div>
              </Link>
              <Link to="/blog/2027-medicare-physician-fee-schedule-radiology/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Policy &amp; Reimbursement</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">2027 Medicare Physician Fee Schedule: What It Means for Radiology</div>
              </Link>
              <Link to="/blog/radiology-revenue-cycle-management/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Practice Economics</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">The $2.6M Radiology Billing Gap Is Also a Reporting Problem</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default RadiologyUncompensatedCareMedicaidCuts;
