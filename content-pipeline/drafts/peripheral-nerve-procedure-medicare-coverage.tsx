import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const PeripheralNerveProcedureMedicareCoverage = () => {
  const post = {
    title: "ACR Pushes Back on Medicare's New Peripheral Nerve Procedure Coverage Rules",
    dateIso: '2026-12-07',
    date: 'December 7, 2026',
    category: 'Market & Policy',
    readingTime: 7,
    description: 'Five Medicare contractors finalized near-identical nerve-procedure coverage rules across 38 states. ACR says the restrictions still go too far.',
  };

  const canonical = 'https://xaid.ai/blog/peripheral-nerve-procedure-medicare-coverage';

  return (
    <>
      <Helmet defer={false}>
        <title>ACR Pushes Back on Medicare's Nerve Procedure Rules | xAID</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="ACR Pushes Back on Medicare's Nerve Procedure Rules | xAID" />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ACR Pushes Back on Medicare's Nerve Procedure Rules | xAID" />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": canonical }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": canonical,
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "peripheral nerve procedure medicare coverage, Medicare LCD peripheral nerve blocks, genicular nerve ablation coverage, local coverage determination radiology"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did Medicare change about peripheral nerve procedure coverage?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Five Medicare Administrative Contractors — CGS Administrators, Palmetto GBA, Noridian Healthcare Solutions, Wellpoint Federal, and WPS — finalized nearly identical Local Coverage Determinations (LCDs) for peripheral nerve injections and procedures for chronic pain, covering 38 states and three territories (9 of the 12 MAC jurisdictions). The policies took effect October 25, 2026, with Noridian's version effective November 1, 2026."
              }
            },
            {
              "@type": "Question",
              "name": "Is genicular nerve ablation for knee pain still covered by Medicare?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, but only under specific criteria. The final LCDs cover a diagnostic genicular nerve block (Kellgren-Lawrence grade 3-4 osteoarthritis, pain of 3+ months, failed conservative care, limited injectate volume, capped at two diagnostic sessions per knee), followed by radiofrequency ablation only if that diagnostic block produced at least 50% relief sustained for 3 months, in a patient who is a poor surgical candidate or has declined surgery. Genicular ablation after a total knee replacement is not covered."
              }
            },
            {
              "@type": "Question",
              "name": "Why did the American College of Radiology object to the peripheral nerve LCDs?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "ACR joined the Society of Interventional Radiology, the American Society of Spine Radiology, the American Society of Anesthesiologists, and other groups — 25 societies in total on the original comment letter — arguing the proposed rules would eliminate coverage for well-established, evidence-based, opioid-sparing procedures and contradicted federal opioid-reduction goals. Even after the finalized rules restored some coverage, ACR continues to ask CMS for clearer guidance on peripheral nerve blocks, revised restrictions on genicular and trigeminal nerve procedures, and more consistent review of coverage decisions across MAC jurisdictions."
              }
            },
            {
              "@type": "Question",
              "name": "Does this Medicare coverage change affect diagnostic CT reporting?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not directly. The LCDs govern interventional pain procedures — nerve blocks and ablation — not diagnostic CT interpretation or reporting codes. The relevance to diagnostic imaging groups is structural: the same jurisdiction-by-jurisdiction Medicare Administrative Contractor system that produced nine different versions of this nerve-procedure policy also governs coverage and reimbursement decisions that touch diagnostic radiology, including AI-assisted reporting workflows."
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
              ACR pushes back on Medicare's new<br />
              <span className="text-white/60">peripheral nerve procedure coverage rules</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              Five Medicare contractors just finalized nearly identical rules restricting nerve blocks and ablation across 38 states. ACR and two dozen other medical societies say the restrictions still cut too deep — and the underlying problem, a patchwork of regional coverage rules, is bigger than this one policy.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '9 of 12', label: 'MAC jurisdictions affected', sub: '38 states + 3 territories' },
            { stat: '25', label: 'Medical societies objected', sub: 'to the original proposal' },
            { stat: 'Oct 25, 2026', label: 'Final LCDs took effect', sub: 'Noridian: Nov 1, 2026' },
            { stat: '≥50%', label: 'Relief required for ablation', sub: 'after a diagnostic nerve block' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What five Medicare contractors just finalized
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Five Medicare Administrative Contractors (MACs) — CGS Administrators, Palmetto GBA, Noridian Healthcare Solutions, Wellpoint Federal, and WPS — finalized nearly identical Local Coverage Determinations covering peripheral nerve injections and procedures for chronic pain, according to{' '}
                <a href="https://radiologybusiness.com/topics/medical-imaging/interventional-radiology/acr-urges-medicare-change-coverage-rules-peripheral-nerve-procedures" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>. Between them, the five contractors administer 9 of the 12 Medicare Administrative Contractor jurisdictions — roughly 38 states and three territories. The policies took effect for services performed on or after October 25, 2026, with Noridian's version following on November 1, 2026.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The finals follow a year-long fight. The MACs first posted proposed versions in September 2025 that, as drafted, would have eliminated coverage for nearly all peripheral nerve blocks and nerve-destruction (ablation) procedures used to manage chronic, non-cancer pain — leaving covered indications narrowed to little more than radiofrequency neurolysis for trigeminal neuralgia and capped corticosteroid injections for a couple of specific conditions. A coalition of 25 medical societies, including the American College of Radiology (ACR) and the Society of Interventional Radiology (SIR), <a href="https://doi.org/10.1016/j.inpm.2025.100707" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">published a formal response</a> in the journal <em>Interventional Pain Medicine</em> arguing the draft policy would contradict federal opioid-reduction goals, push patients toward surgery or opioids instead of image-guided, opioid-sparing alternatives, and relied on an evidence review that omitted recent trials.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What changed between the proposal and the final rule
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-6">
                The finalized LCDs are substantially less restrictive than the September 2025 proposals, according to a policy analysis of the final rules published in the journal <em>Pain Physician</em> by Soin, Sanapati, Navani, and Manchikanti (<a href="https://pubmed.ncbi.nlm.nih.gov/42804294/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Pain Physician, 2026;29(6):403-409</a>). Coverage was restored, with criteria, for several procedure categories the proposal would have eliminated:
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Procedure</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">September 2025 proposal</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">Final LCD (effective Oct./Nov. 2026)</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#444] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Genicular nerve block + ablation (knee OA)</td>
                      <td className="py-3 pr-4">Ablation eliminated</td>
                      <td className="py-3">Covered with criteria: KL grade 3-4, ≥3 months pain, failed conservative care; ablation only after ≥50% relief from a diagnostic block, sustained ≥3 months, max 2 diagnostic sessions per knee</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Trigeminal neuralgia procedures</td>
                      <td className="py-3 pr-4">Narrowed, flagged as containing inaccuracies on anesthesia/surgical options</td>
                      <td className="py-3">Covered, conditioned on ≥50% improvement after a diagnostic trigeminal nerve block</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Morton's neuroma / median neuropathy injections</td>
                      <td className="py-3 pr-4">Hard caps (2-3 lifetime injections)</td>
                      <td className="py-3">Lifetime limits removed (no new frequency limit specified)</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Pudendal, intercostal, ganglion impar, ulnar nerve procedures</td>
                      <td className="py-3 pr-4">Eliminated</td>
                      <td className="py-3">Remain noncovered for chronic pain</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why ACR is still pushing back
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Finalization didn't end the dispute. ACR, again alongside SIR, the American Society of Spine Radiology, the American Society of Anesthesiologists, and other societies, is now asking CMS for clearer guidance on peripheral nerve block coverage, revisions to the remaining restrictions on genicular and trigeminal nerve procedures, and — notably — more consistent review of coverage determinations across MAC jurisdictions, <a href="https://radiologybusiness.com/topics/medical-imaging/interventional-radiology/acr-urges-medicare-change-coverage-rules-peripheral-nerve-procedures" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business reported</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The societies are explicit that they are not seeking blanket coverage for every peripheral nerve intervention. Their position, as quoted in the reporting, is narrower: "a small number of provisions, each identifiable in the [local coverage determination] text or in the evidence cited by the LCDs, restrict patient access in ways that the evidence does not support." That is a request to fix specific clauses, not to roll back the whole framework.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The pattern underneath the policy: coverage rules that differ by zip code
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Strip away the specific CPT codes and this is a now-familiar story for radiology practices: a Medicare policy question gets answered nine different ways because MAC jurisdiction, not clinical evidence, decides what gets paid. The same structural issue has shown up repeatedly in Medicare imaging policy — from the regional phase-in of <Link to="/blog/site-neutral-payments-imaging/" className="text-xaid-blue-strong underline underline-offset-2">site-neutral payment rules</Link> that pay the same imaging study differently depending on where it's performed, to the jurisdiction-specific disputes over the <Link to="/blog/qualifying-payment-amount-no-surprises-act/" className="text-xaid-blue-strong underline underline-offset-2">No Surprises Act's qualifying payment amount</Link>, to the slow, inconsistent pace of Local Coverage Determinations that Congress is now <Link to="/blog/medicare-national-coverage-determination-reform/" className="text-xaid-blue-strong underline underline-offset-2">trying to put deadlines on</Link>. In each case, the uncertainty isn't about whether a service has clinical value — it's about which contractor's rulebook applies.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                It's worth being precise about what this specific LCD dispute is not. Peripheral nerve blocks and radiofrequency ablation are interventional procedures, not diagnostic CT interpretation, and this policy doesn't touch CT reporting codes directly. The overlap for diagnostic imaging groups is structural rather than clinical: many radiology practices run both diagnostic and interventional service lines under the same Medicare billing infrastructure, and the same MAC-by-MAC inconsistency that produced nine versions of this nerve-procedure rule is the same mechanism that governs coverage decisions touching diagnostic imaging and AI-assisted reporting services. A fragmented coverage landscape is a reimbursement-planning problem for a radiology group regardless of which service line triggers it.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                xAID's CT-reporting workflow sits outside this particular coverage dispute — it's a diagnostic reporting product, not an interventional procedure vendor, and this LCD cluster doesn't change how CT studies get billed or read. What it does reinforce is the broader planning reality radiology groups already live with: Medicare coverage rules are regional, contractor-specific, and slow to harmonize, which is exactly why practices need every other part of their workflow to be predictable. On the reporting side, that means a structured, ready-to-sign report — xAID's in-house radiologist reviews every AI-drafted preliminary before it reaches the client's reading radiologist, who signs the final — so the one variable a practice can control, turnaround and report consistency, isn't also left to chance.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What did Medicare change about peripheral nerve procedure coverage?',
                    a: 'Five Medicare Administrative Contractors — CGS Administrators, Palmetto GBA, Noridian Healthcare Solutions, Wellpoint Federal, and WPS — finalized nearly identical Local Coverage Determinations (LCDs) for peripheral nerve injections and procedures for chronic pain, covering 38 states and three territories (9 of the 12 MAC jurisdictions). The policies took effect October 25, 2026, with Noridian's version effective November 1, 2026.',
                  },
                  {
                    q: 'Is genicular nerve ablation for knee pain still covered by Medicare?',
                    a: 'Yes, but only under specific criteria. The final LCDs cover a diagnostic genicular nerve block (Kellgren-Lawrence grade 3-4 osteoarthritis, pain of 3+ months, failed conservative care, limited injectate volume, capped at two diagnostic sessions per knee), followed by radiofrequency ablation only if that diagnostic block produced at least 50% relief sustained for 3 months, in a patient who is a poor surgical candidate or has declined surgery. Genicular ablation after a total knee replacement is not covered.',
                  },
                  {
                    q: 'Why did the American College of Radiology object to the peripheral nerve LCDs?',
                    a: 'ACR joined the Society of Interventional Radiology, the American Society of Spine Radiology, the American Society of Anesthesiologists, and other groups — 25 societies in total on the original comment letter — arguing the proposed rules would eliminate coverage for well-established, evidence-based, opioid-sparing procedures and contradicted federal opioid-reduction goals. Even after the finalized rules restored some coverage, ACR continues to ask CMS for clearer guidance on peripheral nerve blocks, revised restrictions on genicular and trigeminal nerve procedures, and more consistent review of coverage decisions across MAC jurisdictions.',
                  },
                  {
                    q: 'Does this Medicare coverage change affect diagnostic CT reporting?',
                    a: "Not directly. The LCDs govern interventional pain procedures — nerve blocks and ablation — not diagnostic CT interpretation or reporting codes. The relevance to diagnostic imaging groups is structural: the same jurisdiction-by-jurisdiction Medicare Administrative Contractor system that produced nine different versions of this nerve-procedure policy also governs coverage and reimbursement decisions that touch diagnostic radiology, including AI-assisted reporting workflows.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/medical-imaging/interventional-radiology/acr-urges-medicare-change-coverage-rules-peripheral-nerve-procedures" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, "ACR urges Medicare to change coverage rules for peripheral nerve procedures" (December 4, 2026); McCormick et al., <a href="https://doi.org/10.1016/j.inpm.2025.100707" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Interventional Pain Medicine</a> (2025); Soin et al., <a href="https://pubmed.ncbi.nlm.nih.gov/42804294/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Pain Physician</a> 2026;29(6):403-409. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Keep the parts of radiology you can control, predictable."
          sub="Coverage rules may differ by jurisdiction — your CT reporting turnaround doesn't have to. See radiologist-reviewed, ready-to-sign reports on 5 free studies."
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
              <Link to="/blog/site-neutral-payments-imaging/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Policy &amp; Reimbursement</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Site-Neutral Payments, Explained</div>
              </Link>
              <Link to="/blog/qualifying-payment-amount-no-surprises-act/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Policy &amp; Reimbursement</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">QPA Formula Struck Down: What It Means for Radiology</div>
              </Link>
              <Link to="/blog/medicare-national-coverage-determination-reform/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Medicare Coverage Decisions: H.R. 8500 Explained</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default PeripheralNerveProcedureMedicareCoverage;
