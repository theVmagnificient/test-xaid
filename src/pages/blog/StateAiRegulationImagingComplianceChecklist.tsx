import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const StateAiRegulationImagingComplianceChecklist = () => {
  const post = {
    title: 'State AI Rules Are Arriving Before Federal Ones: A Checklist for Imaging AI Buyers',
    dateIso: '2026-12-13',
    date: 'December 13, 2026',
    category: 'Market & Policy',
    readingTime: 8,
    description: 'States already require AI disclosure and limit AI-only coverage denials while federal rules stay drafts. A checklist for imaging AI buyers.',
  };

  return (
    <>
      <Helmet defer={false}>
        <title>State AI Rules Are Arriving Before Federal Ones | xAID</title>
        <meta name="description" content="States already require AI disclosure and limit AI-only coverage denials while federal rules stay drafts. A checklist for imaging AI buyers." />
        <link rel="canonical" href="https://xaid.ai/blog/state-ai-regulation-imaging-compliance-checklist/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="State AI Rules Are Arriving Before Federal Ones | xAID" />
        <meta property="og:description" content="States already require AI disclosure and limit AI-only coverage denials while federal rules stay drafts. A checklist for imaging AI buyers." />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="State AI Rules Are Arriving Before Federal Ones | xAID" />
        <meta name="twitter:description" content="States already require AI disclosure and limit AI-only coverage denials while federal rules stay drafts. A checklist for imaging AI buyers." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/state-ai-regulation-imaging-compliance-checklist" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/state-ai-regulation-imaging-compliance-checklist",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "ai regulation in healthcare, state ai law healthcare, ai disclosure imaging, ai liability radiology, imaging AI vendor compliance"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Is there a federal law regulating AI disclosure or liability in healthcare?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not yet. As of late 2026, the FDA has only published a discussion paper on a risk-based approach to regulating generative-AI-enabled medical devices (August 2026, comments closed October 19), and the White House issued Executive Order 14365 in December 2025 directing agencies to challenge and preempt state AI laws — but neither creates a binding federal disclosure or liability standard of its own. States have moved first with enforceable law."
              }
            },
            {
              "@type": "Question",
              "name": "Which states already have AI health-care disclosure or liability rules?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "California's AB 3030 has required a disclaimer on AI-generated clinical patient messages since January 1, 2025, waived only if a human provider reviewed the message first. Utah's AI Policy Act has required upfront AI-use disclosure from more than 30 licensed health professions since May 2024. Illinois's HB 1806 restricted AI in behavioral-health therapy starting August 2025. Alabama's SB 63 bars health insurers from relying solely on AI to deny coverage, effective October 1, 2026."
              }
            },
            {
              "@type": "Question",
              "name": "Do any of the state bills target diagnostic imaging AI specifically?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The American College of Radiology said seven bills were under consideration in five states as of spring 2026, most aimed at AI's role in insurance coverage and utilization-review decisions — which directly affects how imaging prior authorizations and denials get handled, even though the bills regulate payers rather than diagnostic report-generation AI. No state has yet passed a law naming AI-generated imaging reports specifically, but the disclosure-plus-human-review pattern is consistent across every law passed so far."
              }
            },
            {
              "@type": "Question",
              "name": "What should an imaging center do before signing with an AI-CT-reporting vendor?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Inventory every state where patients and reports actually sit, not just vendor headquarters; confirm the workflow keeps a licensed radiologist reviewing output before it reaches a patient or payer (the exemption most disclosure laws are built around); ask who carries liability if a state later classifies the tool as high-risk; and build contract language that can absorb new state disclosure or consent requirements without a redeployment."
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
              States are regulating AI in health care.<br />
              <span className="text-white/60">Washington is still drafting.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              While the FDA collects comments and the White House tries to preempt state law before it spreads further, California, Utah, Illinois, Alabama, and Colorado already have enforceable rules on AI disclosure, oversight, and liability in health care. Here's what that patchwork means for imaging centers evaluating an AI-CT-reporting vendor.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '7', label: 'State AI health bills ACR tracked', sub: 'across 5 states, spring 2026' },
            { stat: 'Jan 2025', label: 'CA AI-disclosure law in effect', sub: 'AB 3030, patient messages' },
            { stat: '30+', label: 'Utah licensed professions covered', sub: 'incl. physicians, rad techs' },
            { stat: 'Dec 2025', label: 'White House AI-preemption order', sub: 'seeks one federal ceiling' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The pattern: states move, Washington drafts
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                <a href="https://www.medtechdive.com/news/states-are-writing-their-own-playbook-as-federal-health-ai-rules-remain-mur/876731/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">MedTech Dive reported</a> that limited federal action is forcing states to write their own rules for AI in health care — covering everything from chatbot disclosures to ambient scribes to mental-health tools — and that the differences between states are "on full display." The FDA's only move so far is a discussion paper, <a href="https://www.fda.gov/media/194242/download" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">"Considerations for the Regulation of Generative AI-Enabled Medical Devices"</a>, published in August 2026 with comments closing October 19 — concepts, not binding rules. As Randi Seigel, a partner at Manatt, Phelps &amp; Phillips, noted in that reporting, it's too early to know what rules will govern this fast-evolving area. Beyond the discussion paper, Ali Hartley, chief legal officer at SimplePractice, added that there's little indication of what's next on the federal level.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The other federal move cuts the opposite way. In December 2025, the White House signed <a href="https://www.whitehouse.gov/wp-content/uploads/2025/12/eo-14365.pdf" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Executive Order 14365</a>, "Ensuring a National Policy Framework for Artificial Intelligence," directing a Department of Justice task force to challenge state AI laws in court and asking Congress for a single federal standard that preempts conflicting state ones. That is a plan to eventually override the patchwork — not a disclosure or liability rule imaging buyers can comply with today. Hartley also summed up the practical result for providers in the same reporting: "Providers don't need to 'navigate around' the law. They need to stay within it." Right now, "the law" overwhelmingly means state law.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Four places states have already legislated
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                None of the laws below were written with CT-reporting AI in mind. But together they define the compliance posture every AI tool touching a patient's care is being pulled toward — and imaging is not exempt from the pattern just because today's laws target chatbots and claims software.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Disclosure of AI-generated patient communications',
                    desc: 'California\'s AB 3030 has required, since January 1, 2025, that any AI-generated clinical patient message carry a disclaimer and instructions for reaching a human provider — unless a licensed provider reviewed the message first, in which case no disclaimer is required at all.',
                  },
                  {
                    title: 'Blanket disclosure for licensed professions',
                    desc: 'Utah\'s AI Policy Act has required upfront AI-use disclosure before any interaction since May 2024, and applies to more than 30 Utah-regulated health professions — physicians, nurses, pharmacists, and radiologic technologists among them.',
                  },
                  {
                    title: 'Limits on AI in coverage and utilization review',
                    desc: 'The American College of Radiology said seven state bills were under consideration in five states as of spring 2026 aimed at AI\'s role in insurance coverage decisions. Alabama\'s SB 63, passed unanimously and signed into law, bars insurers from relying solely on AI to deny or reduce coverage and requires a qualified professional on every adverse determination, effective October 1, 2026 — directly relevant to how imaging prior authorizations get decided.',
                  },
                  {
                    title: 'Liability rules that are still being fought over',
                    desc: 'California\'s AB 2575 would have barred AI developers and deployers from using a clinician\'s failure to override an AI output as a legal shield against liability. It passed both chambers of the legislature in August 2026 and was vetoed by Governor Newsom in September 2026 as impractical to enforce — a reminder that the liability question is active, not settled, and can swing either way within a single legislative session.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                State AI rules move faster than federal ones — and can reverse just as fast
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Colorado is the cautionary tale worth knowing before anyone assumes a state classification, once made, stays put. Colorado's 2024 AI Act (SB 24-205) would have imposed impact assessments and ongoing risk-management duties on "high-risk" AI systems, a category broad enough to eventually reach clinical decision-support tools. Its effective date was pushed back once by five months, then its enforcement was paused by a federal court, and it was <a href="https://www.lathropgpm.com/insights/colorado-enacts-new-law-regulating-automated-decision-making-technology/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">repealed and replaced by SB 26-189</a> before it ever took effect — a narrower "automated decision-making technology" framework built around disclosure and consumer rights instead, effective January 1, 2027.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The lesson for an imaging buyer isn't that high-risk classification is coming for diagnostic AI tomorrow. It's that the legal basis for compliance can change mid-contract, in either direction, well before Washington settles anything. A vendor relationship built around transparency and human review tends to survive that volatility; one built around a narrow reading of today's rules does not.
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 pr-4 text-[#0D0D0D] font-medium">Rule</th>
                      <th className="text-left py-3 pr-4 text-[#0D0D0D] font-medium">What it actually does</th>
                      <th className="text-left py-3 text-[#0D0D0D] font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['CA AB 3030 (state)', 'Disclaimer on AI-generated patient messages; waived if human-reviewed', 'In effect since Jan 1, 2025'],
                      ['Utah AI Policy Act (state)', 'Upfront AI-use disclosure, 30+ licensed health professions', 'In effect since May 2024'],
                      ['AL SB 63 (state)', 'Bars insurer reliance on AI alone for coverage denials', 'Effective Oct 1, 2026'],
                      ['CO SB 24-205 → SB 26-189 (state)', 'High-risk impact assessments, replaced by disclosure/consumer-rights model', 'Original repealed; new law effective Jan 1, 2027'],
                      ['CA AB 2575 (state)', 'Would bar "no override" as a liability shield for AI/CDS vendors', 'Passed legislature, vetoed Sept 2026'],
                      ['FDA GenAI discussion paper (federal)', 'Risk-based concepts for GenAI-enabled devices; non-binding', 'Published Aug 2026, comment period closed'],
                      ['White House EO 14365 (federal)', 'Directs agencies to challenge and preempt state AI laws', 'Signed Dec 2025; no disclosure/liability rule of its own'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        {row.map((cell, i) => (
                          <td key={i} className={`py-3 ${i < 2 ? 'pr-4' : ''} text-[#444] font-light`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A compliance checklist for imaging AI buyers
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                None of this replaces legal review of a specific contract in a specific state. But before signing with an AI-CT-reporting vendor, these are the questions the state patchwork makes worth asking now rather than after a law lands:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: '1. Map the states where patients and reports actually sit',
                    desc: 'Disclosure and liability law follows the patient and the facility, not the vendor\'s headquarters. A multi-site imaging group or teleradiology provider reading across state lines may already be subject to several of these regimes at once.',
                  },
                  {
                    title: '2. Confirm human review is real, not a checkbox',
                    desc: 'AB 3030\'s exemption — no disclaimer required if a licensed provider reviewed the AI output first — is the structural pattern underneath nearly every state law in this space. A workflow where a radiologist genuinely reviews every report before it moves on is a compliance asset, not just a quality one.',
                  },
                  {
                    title: '3. Ask who carries liability if the classification changes',
                    desc: 'Colorado shows a tool can be swept into a "high-risk" or "automated decision-making" category by a law that didn\'t exist when the contract was signed. Get clear, in writing, on whether the vendor or the buyer owns that risk if it happens.',
                  },
                  {
                    title: '4. Track utilization-review bills even if they target payers',
                    desc: 'Alabama, Minnesota, New Hampshire, Wisconsin, Michigan, and Massachusetts bills aimed at insurers\' use of AI in coverage decisions reshape how imaging prior authorizations and denials get contested — which affects an imaging practice\'s revenue cycle even when the AI in question isn\'t the reporting tool itself.',
                  },
                  {
                    title: '5. Build contracts that can absorb a new disclosure rule without a redeployment',
                    desc: 'Consent language, patient-facing disclosures, and audit logging should be configurable, not hardcoded — because the next state law is unlikely to look exactly like the last one.',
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
                This state patchwork complements, rather than duplicates, the federal and professional-society rules imaging buyers are already tracking — the <Link to="/blog/fda-ai-guidance-priorities-2027/" className="text-xaid-blue-strong underline underline-offset-2">FDA's device-level guidance priorities</Link>, the <Link to="/blog/ama-agentic-ai-governance-checklist/" className="text-xaid-blue-strong underline underline-offset-2">AMA's agentic-AI governance framework</Link>, and <Link to="/blog/acr-ai-accreditation-vendor-selection/" className="text-xaid-blue-strong underline underline-offset-2">ACR's facility accreditation program</Link> are all federal or professional-society rules, not state statutes, and none of them resolve what a specific state requires for disclosure or liability. On the human-review question every one of these regimes keeps coming back to, xAID's workflow is built around exactly that pattern: xAID's in-house radiologist reviews every preliminary report, and it reaches a client ready-to-sign, with the reading radiologist's signature remaining the final step before it reaches a patient's chart.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Is there a federal law regulating AI disclosure or liability in healthcare?',
                    a: 'Not yet. As of late 2026, the FDA has only published a discussion paper on a risk-based approach to regulating generative-AI-enabled medical devices (August 2026, comments closed October 19), and the White House issued Executive Order 14365 in December 2025 directing agencies to challenge and preempt state AI laws — but neither creates a binding federal disclosure or liability standard of its own. States have moved first with enforceable law.',
                  },
                  {
                    q: 'Which states already have AI health-care disclosure or liability rules?',
                    a: "California's AB 3030 has required a disclaimer on AI-generated clinical patient messages since January 1, 2025, waived only if a human provider reviewed the message first. Utah's AI Policy Act has required upfront AI-use disclosure from more than 30 licensed health professions since May 2024. Illinois's HB 1806 restricted AI in behavioral-health therapy starting August 2025. Alabama's SB 63 bars health insurers from relying solely on AI to deny coverage, effective October 1, 2026.",
                  },
                  {
                    q: 'Do any of the state bills target diagnostic imaging AI specifically?',
                    a: "The American College of Radiology said seven bills were under consideration in five states as of spring 2026, most aimed at AI's role in insurance coverage and utilization-review decisions — which directly affects how imaging prior authorizations and denials get handled, even though the bills regulate payers rather than diagnostic report-generation AI. No state has yet passed a law naming AI-generated imaging reports specifically, but the disclosure-plus-human-review pattern is consistent across every law passed so far.",
                  },
                  {
                    q: 'What should an imaging center do before signing with an AI-CT-reporting vendor?',
                    a: 'Inventory every state where patients and reports actually sit, not just vendor headquarters; confirm the workflow keeps a licensed radiologist reviewing output before it reaches a patient or payer (the exemption most disclosure laws are built around); ask who carries liability if a state later classifies the tool as high-risk; and build contract language that can absorb new state disclosure or consent requirements without a redeployment.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://www.medtechdive.com/news/states-are-writing-their-own-playbook-as-federal-health-ai-rules-remain-mur/876731/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">MedTech Dive</a>, "States are writing their own playbook as federal health AI rules remain murky" (Dec. 9, 2026); <a href="https://www.fda.gov/media/194242/download" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">FDA, "Considerations for the Regulation of Generative AI-Enabled Medical Devices"</a> (Aug. 2026); <a href="https://www.whitehouse.gov/wp-content/uploads/2025/12/eo-14365.pdf" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Executive Order 14365</a> (Dec. 11, 2025); <a href="https://www.afslaw.com/perspectives/alerts/california-requires-disclaimers-health-care-providers-ai-generated-patient" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Alston &amp; Bird on AB 3030</a>; <a href="https://bassberry.com/news/utah-ai-acts-impact-on-healthcare-and-other-regulated-occupations/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Bass, Berry &amp; Sims on the Utah AI Policy Act</a>; <a href="https://www.acr.org/News-and-Publications/2026/state-ai-healthcare-bills-draw-acr-attention" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">ACR, "State AI Healthcare Bills Draw ACR Attention"</a>; <a href="https://wtlgovernance.com/insights/updates/alabama-sb63-ai-health-insurance-coverage/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">coverage of Alabama SB 63</a>; <a href="https://nurse.org/news/california-nurse-ai-override-bill-veto/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Nurse.org on the AB 2575 veto</a>; <a href="https://www.bakerdonelson.com/illinois-passes-extensive-law-regulating-ai-in-behavioral-health" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Baker Donelson on Illinois HB 1806</a>; and <a href="https://www.lathropgpm.com/insights/colorado-enacts-new-law-regulating-automated-decision-making-technology/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Lathrop GPM on Colorado SB 26-189</a>. Figures and dates are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Build on a workflow that already fits the pattern regulators keep writing"
          sub="Disclosure, human review, and clear accountability aren't a compliance burden for xAID's workflow — they describe it. Try it on 5 free studies."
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
              <Link to="/blog/fda-ai-guidance-priorities-2027/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Regulatory &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">FDA's FY2027 AI Guidance Priorities: What Imaging Buyers Should Watch</div>
              </Link>
              <Link to="/blog/ama-agentic-ai-governance-checklist/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">AMA's Agentic AI Governance Framework: A Checklist for Imaging AI Buyers</div>
              </Link>
              <Link to="/blog/acr-ai-accreditation-vendor-selection/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Regulatory &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">ACR's New AI Accreditation Program: A New Line Item on the Vendor Checklist</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default StateAiRegulationImagingComplianceChecklist;
