import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const AiCredentialingPrivilegingRadiology = () => {
  const post = {
    title: 'AI Credentialing in Radiology: Why Models Need Privileging, Not Just FDA Clearance',
    dateIso: '2026-12-09',
    date: 'December 9, 2026',
    category: 'Market & Policy',
    readingTime: 8,
    description: "Experts want AI models credentialed and privileged like physicians, not just FDA-cleared. What AI credentialing means for radiology vendor contracts now.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>AI Credentialing in Radiology: Beyond FDA Clearance | xAID</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href="https://xaid.ai/blog/ai-credentialing-privileging-radiology" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="AI Credentialing in Radiology: Beyond FDA Clearance | xAID" />
        <meta property="og:description" content={post.description} />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Credentialing in Radiology: Beyond FDA Clearance | xAID" />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/ai-credentialing-privileging-radiology" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/ai-credentialing-privileging-radiology",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "ai credentialing, AI privileging radiology, JACR editorial AI governance, radiology AI oversight committee, AI vendor contract credentialing"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What does AI credentialing and privileging mean in radiology?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It's a proposal, laid out in a December 2026 JACR editorial, to evaluate AI models the way hospitals evaluate individual physicians: verify a model's evidence and training, then grant it specific \"privileges\" for specific tasks on a specific patient population — reassessed on an ongoing basis, with the authority to suspend those privileges if real-world performance slips. That's distinct from a one-time FDA clearance or a facility-wide accreditation badge."
              }
            },
            {
              "@type": "Question",
              "name": "How is AI credentialing different from FDA clearance or facility accreditation?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "FDA clearance evaluates a specific algorithm once, before it reaches the market, based on the manufacturer's submitted data. Facility accreditation (such as ACR's AI Accreditation program) evaluates whether a practice has the governance processes to run AI safely overall. Model-specific credentialing and privileging, as proposed in the JACR editorial, sits closer to the point of care: it asks whether this particular model, for this particular task and population, is still performing within tolerance, on an ongoing basis — the same logic used to grant and periodically reappraise a physician's clinical privileges."
              }
            },
            {
              "@type": "Question",
              "name": "What are the four scenarios of AI autonomy described in the JACR editorial?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The editorial, authored by Christoph Wald and colleagues, maps four scenarios of increasing AI complexity and autonomy: workflow triage that prioritizes exams with suspected findings; extraction of quantitative imaging data paired with personalized risk prediction; accelerated reporting through summarization and draft-impression generation; and a hypothetical scenario of independent model operation. Each step raises the governance and liability stakes."
              }
            },
            {
              "@type": "Question",
              "name": "What should imaging centers do now about AI credentialing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The editorial recommends standing up a multidisciplinary AI governance committee with authority to approve, modify, or reject clinical AI uses; validating each model locally against the practice's own patients, equipment, and workflows before go-live; training and credentialing clinicians on specific AI tools; keeping diagnostic and unvalidated outputs clearly separated; tracking model versions, overrides, and errors; and setting performance thresholds that trigger suspension. Imaging centers can start by writing those same rights — version change logs, local validation data, suspension clauses — into AI vendor contracts."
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
              AI credentialing: why models need<br />
              <span className="text-white/60">privileging, not just FDA clearance</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A December 8 JACR editorial argues radiology's AI governance has a missing rung: evaluating each model the way hospitals already evaluate each physician — not a one-time FDA clearance, and not a facility-wide accreditation badge, but ongoing, model-specific privileging.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: 'Dec 8, 2026', label: 'JACR editorial published', sub: 'Wald et al.' },
            { stat: '~500', label: 'FDA-cleared AI products', sub: 'imaging SaMD, on the market' },
            { stat: '4', label: 'AI autonomy scenarios', sub: 'triage to independent reporting' },
            { stat: '6', label: 'Governance steps urged', sub: 'board to suspension protocol' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the editorial argues
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                An editorial published December 8, 2026 in the <a href="https://doi.org/10.1016/j.jacr.2026.11.007" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Journal of the American College of Radiology</a> — "The Shifting Standard of Care in the Age of Artificial Intelligence: Implications for Liability, Governance, and the Future of Radiology Practice" — makes a case radiology hasn't fully reckoned with yet: the oversight layers built for imaging AI so far stop one rung short of where hospitals already apply their most rigorous check in medicine.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The piece is co-authored by Christoph Wald, MD, PhD, MBA — chair of the ACR Board of Chancellors and professor of radiology at Mayo Clinic — together with health-law attorney Caroline Popper (chair of the AI Task Force, Health Law Section, American Bar Association), Mayo Clinic radiologists Vera Sorin and Jeremy Collins, and Robert C. Heist, as reported by <a href="https://radiologybusiness.com/topics/artificial-intelligence/radiology-experts-call-ai-credentialing-and-privileging" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The scale of the shift is already visible in the numbers the authors cite: nearly <strong>500</strong> AI-enabled, commercially available Software as a Medical Device imaging products have been cleared by the FDA in the United States. Early tools were narrow — workflow triage, detection flags — leaving radiologists to integrate the output into their own reports. More recently, practices have begun evaluating foundation models that draft full diagnostic reports directly from source images, which the authors say is reshaping the practice of radiology and, with it, the legal standard of care.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The credentialing-and-privileging analogy
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                In a hospital, credentialing verifies a physician's training and licensure once; privileging is the separate, ongoing step that grants them permission to perform specific procedures, reappraised on a cycle as their actual performance is tracked. A radiologist doesn't get blanket authority to do everything a license technically allows — they're privileged for the specific things their institution has verified they do well, and that privilege can be narrowed or suspended if performance data says otherwise.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The JACR authors argue AI models deserve the same structure. FDA clearance is closer to a medical license: a one-time, premarket judgment that a specific algorithm is safe and effective, based on the manufacturer's own submitted evidence. Facility-level accreditation programs — including <Link to="/blog/acr-ai-accreditation-vendor-selection/" className="text-xaid-blue-strong underline underline-offset-2">ACR's new AI Accreditation program</Link>, which evaluates whether a practice has sound governance processes for AI overall — are closer to a hospital's own accreditation. Neither one asks the question privileging asks: is this specific model, performing this specific task, on this institution's own patients and workflow, still working as expected, right now?
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's a different layer of oversight, not a replacement for the other two. A model can be FDA-cleared and sit inside an accredited facility and still fail the privileging test if its local performance drifts, a vendor pushes a silent model update, or it's being used on a population it was never validated against.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Four scenarios of escalating AI autonomy
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                To help practices reason about where their own tools sit, the editorial maps four scenarios of increasing AI complexity and autonomy:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: '1. Workflow triage',
                    desc: 'AI reprioritizes a worklist to surface exams with suspected findings sooner — the most established use case today, with the smallest direct effect on the final report.',
                  },
                  {
                    title: '2. Quantitative extraction and risk prediction',
                    desc: 'AI pulls qualitative and quantitative data out of the images and generates personalized risk scores that a radiologist incorporates into their own interpretation.',
                  },
                  {
                    title: '3. Accelerated reporting',
                    desc: 'AI summarizes findings and drafts the impression directly, moving from assisting the radiologist toward producing the substance of the report itself.',
                  },
                  {
                    title: '4. Independent model operation (hypothetical)',
                    desc: "A scenario the authors describe as not yet real but worth planning for: a model operating without a radiologist reviewing every case before it's finalized.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Most AI CT-reporting tools in production today, including draft-generation foundation models, sit in scenario three — which is exactly where the authors say governance needs to catch up fastest, since the model's output is doing more of the interpretive work than ever before.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the editorial recommends
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                As Dr. Wald put it in comments accompanying the editorial's release: "Buying an AI product and expecting it to work as marketed by the manufacturer is not an AI strategy." Providers, he said, "must validate AI locally, monitor it continuously and ensure qualified clinicians remain accountable for patient care." The editorial translates that into six concrete steps:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Stand up a multidisciplinary AI governance committee',
                    desc: 'A standing body — not an ad hoc sign-off — with real authority to approve, modify, or reject a clinical AI use case.',
                  },
                  {
                    title: 'Validate every model locally before go-live',
                    desc: "Test each system against the practice's own patients, scanners, and workflows rather than relying on manufacturer claims or FDA clearance alone.",
                  },
                  {
                    title: 'Train and credential clinicians per tool',
                    desc: "Document that each radiologist has been trained on a given AI product's specific capabilities and failure modes — the clinician-side half of privileging.",
                  },
                  {
                    title: 'Keep diagnostic and non-diagnostic outputs visibly separate',
                    desc: 'Unvalidated or research-mode outputs should never blend into the final clinical report in a way that obscures their provenance.',
                  },
                  {
                    title: 'Track versions, overrides, and errors',
                    desc: 'Log every model version, every radiologist override, and every error, and watch for performance change over time.',
                  },
                  {
                    title: 'Set failure thresholds and suspension protocols',
                    desc: "The model-level equivalent of pulling a physician's privileges: if real-world performance falls below an agreed bar, pull the tool from service until it's revalidated.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Three oversight layers, not one
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The editorial is explicit that credentialing and privileging adds a layer rather than substituting for the two that already exist. Laid side by side, the three cover different questions, at different points in time:
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 pr-4 text-[#0D0D0D] font-medium">Oversight layer</th>
                      <th className="text-left py-3 pr-4 text-[#0D0D0D] font-medium">What it checks</th>
                      <th className="text-left py-3 text-[#0D0D0D] font-medium">Physician analogy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['FDA clearance', 'Premarket safety/efficacy evidence for one algorithm, one time', 'Medical license'],
                      ['Facility AI accreditation (e.g. ACR)', "Whether the practice's overall AI governance is sound", 'Hospital accreditation'],
                      ['Model credentialing & privileging (proposed)', 'Whether this specific model, on this population and workflow, still performs — continuously', 'Physician credentialing & privileging'],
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
                What it means for vendor contracts and oversight committees
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                If credentialing-style privileging becomes the expectation, two structures change for imaging centers. First, AI vendor contracts need to carry rights that today are often missing: access to model version change logs, data-sharing for local validation, defined performance thresholds, and a contractual path to suspend or exit if a model's real-world accuracy drifts — the commercial equivalent of a suspension protocol.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Second, the "AI governance committee" referenced across the editorial, ACR's accreditation program, and the ACR-SIIM Practice Parameter for Imaging AI needs to function less like a one-time procurement sign-off and more like a credentials committee: multidisciplinary (radiology, IT/informatics, compliance, risk management), meeting on a schedule, with the explicit authority to grant, narrow, or pull a model's privileges — and the data (via ACR's Assess-AI registry or an equivalent) to make that call on evidence rather than vendor assurances.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The scenario the editorial flags as moving fastest — accelerated reporting, where a model drafts the substance of the report — is the one <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="text-xaid-blue-strong underline underline-offset-2">foundation-model CT reporting</Link> already operates in today, which is exactly why the privileging argument matters for buyers evaluating it. AI CT reporting built around a documented, continuously monitored model, with xAID's in-house radiologist reviewing every preliminary and the report delivered ready-to-sign for the client's reading radiologist, gives an institution the audit trail a credentialing committee would need — version history, override logs, and performance data — rather than a black box a practice has to take on faith.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What does AI credentialing and privileging mean in radiology?',
                    a: 'It\'s a proposal, laid out in a December 2026 JACR editorial, to evaluate AI models the way hospitals evaluate individual physicians: verify a model\'s evidence and training, then grant it specific "privileges" for specific tasks on a specific patient population — reassessed on an ongoing basis, with the authority to suspend those privileges if real-world performance slips. That\'s distinct from a one-time FDA clearance or a facility-wide accreditation badge.',
                  },
                  {
                    q: 'How is AI credentialing different from FDA clearance or facility accreditation?',
                    a: "FDA clearance evaluates a specific algorithm once, before it reaches the market, based on the manufacturer's submitted data. Facility accreditation (such as ACR's AI Accreditation program) evaluates whether a practice has the governance processes to run AI safely overall. Model-specific credentialing and privileging, as proposed in the JACR editorial, sits closer to the point of care: it asks whether this particular model, for this particular task and population, is still performing within tolerance, on an ongoing basis — the same logic used to grant and periodically reappraise a physician's clinical privileges.",
                  },
                  {
                    q: 'What are the four scenarios of AI autonomy described in the JACR editorial?',
                    a: 'The editorial, authored by Christoph Wald and colleagues, maps four scenarios of increasing AI complexity and autonomy: workflow triage that prioritizes exams with suspected findings; extraction of quantitative imaging data paired with personalized risk prediction; accelerated reporting through summarization and draft-impression generation; and a hypothetical scenario of independent model operation. Each step raises the governance and liability stakes.',
                  },
                  {
                    q: 'What should imaging centers do now about AI credentialing?',
                    a: 'The editorial recommends standing up a multidisciplinary AI governance committee with authority to approve, modify, or reject clinical AI uses; validating each model locally against the practice\'s own patients, equipment, and workflows before go-live; training and credentialing clinicians on specific AI tools; keeping diagnostic and unvalidated outputs clearly separated; tracking model versions, overrides, and errors; and setting performance thresholds that trigger suspension. Imaging centers can start by writing those same rights — version change logs, local validation data, suspension clauses — into AI vendor contracts.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: Wald C, Popper C, Sorin V, Collins JD, Heist RC. "The Shifting Standard of Care in the Age of Artificial Intelligence: Implications for Liability, Governance, and the Future of Radiology Practice." <em>Journal of the American College of Radiology</em>, published online December 8, 2026. DOI: <a href="https://doi.org/10.1016/j.jacr.2026.11.007" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">10.1016/j.jacr.2026.11.007</a>. As reported by <a href="https://radiologybusiness.com/topics/artificial-intelligence/radiology-experts-call-ai-credentialing-and-privileging" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a> and in the <a href="https://www.eurekalert.org/news-releases/1154491" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">EurekAlert press release</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Privileging-ready AI, not a black box"
          sub="Version history, override logs, and radiologist-reviewed drafts — the audit trail a credentialing committee needs. Try xAID on 5 free studies."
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
              <Link to="/blog/acr-ai-accreditation-vendor-selection/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Regulatory &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">ACR's New AI Accreditation Program: A New Line Item on the Vendor Checklist</div>
              </Link>
              <Link to="/blog/radiology-ai-vendor-evaluation-checklist/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Buyer Guide</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">ECRI's New AI Error Tracker Changes the Radiology AI Vendor Evaluation Checklist</div>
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

export default AiCredentialingPrivilegingRadiology;
