import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const LungRadsUpdate = () => {
  const post = {
    title: "ACR's Lung-RADS Update: What Changed in v2026, and What Reporting Templates Must Catch Up On",
    dateIso: '2026-12-01',
    date: 'December 1, 2026',
    category: 'Market & Policy',
    readingTime: 7,
    description: "ACR released Lung-RADS v2026 on November 30, revising nodule measurement, category language, and follow-up guidance. Here's what changed, and why every screening report template — dictated or AI-drafted — now needs a version check.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>ACR's Lung-RADS Update: What Changed in v2026 | xAID</title>
        <meta name="description" content="ACR's Lung-RADS v2026 revises nodule measurement, categories, and follow-up guidance. What changed, and what screening report templates must update first." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="ACR's Lung-RADS Update: What Changed in v2026 | xAID" />
        <meta property="og:description" content="ACR's Lung-RADS v2026 revises nodule measurement, categories, and follow-up guidance. What changed, and what screening report templates must update first." />
        <meta property="og:url" content="https://xaid.ai/blog/lung-rads-update" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ACR's Lung-RADS Update: What Changed in v2026 | xAID" />
        <meta name="twitter:description" content="ACR's Lung-RADS v2026 revises nodule measurement, categories, and follow-up guidance. What changed, and what screening report templates must update first." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/lung-rads-update" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/lung-rads-update",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "Lung-RADS update, ACR Lung-RADS v2026, lung cancer screening CT reporting, structured reporting compliance, Lung-RADS categories"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is Lung-RADS and why did the ACR update it?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Lung-RADS (Lung CT Screening Reporting & Data System) is the American College of Radiology's standard for classifying and managing nodules found on low-dose CT lung cancer screening. ACR released Lung-RADS v2026 on November 30, 2026, saying the update reflects more than a decade of screening outcomes, published evidence, and expert consensus since the system launched in 2014."
              }
            },
            {
              "@type": "Question",
              "name": "What specifically changed in Lung-RADS v2026?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "ACR now recommends reporting nodule size in whole millimeters rather than decimals, and it updated the definition of nodule growth to account for normal CT measurement variability. It also rewrote category descriptions to communicate the degree of cancer suspicion more clearly, refined how radiologists classify certain ground-glass nodules, pleural-contact nodules, and atypical pulmonary cysts, clarified when PET/CT is appropriate, and added a recommendation for multidisciplinary discussion in specific clinical scenarios."
              }
            },
            {
              "@type": "Question",
              "name": "Does the Lung-RADS v2026 update affect AI-generated and dictated reports the same way?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Lung-RADS criteria live inside whatever tool produces the report — a dictation macro, a PACS/RIS structured-reporting template, or an AI report-drafting system — not in the radiologist's head alone. Any of those can lag the new version if the underlying template, macro set, or model logic hasn't been updated with the v2026 measurement rules, category language, and management recommendations."
              }
            },
            {
              "@type": "Question",
              "name": "When should imaging centers confirm their reporting templates are updated?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Before the next screening CT is read. Lung-RADS versioning isn't backward-compatible in a way that can be patched after the fact — a report generated against v2022 logic on the day v2026 takes effect is already out of date. Centers and teleradiology groups should confirm with their dictation, PACS/RIS, and any AI reporting vendor that templates reflect v2026 before resuming screening reads, not after an audit flags the gap."
              }
            },
            {
              "@type": "Question",
              "name": "Where does xAID fit into a Lung-RADS version update?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "xAID's CT report drafts are generated from structured, centrally maintained logic rather than site-by-site dictation macros, which is what keeps a classification-system change like Lung-RADS v2026 from silently drifting out of sync across sites. Every preliminary still gets in-house radiologist review before it goes out ready-to-sign — the version update doesn't change who is accountable for the final report."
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
              ACR's Lung-RADS update is a reporting-compliance event,<br />
              <span className="text-white/60">not just a clinical refinement</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              Lung-RADS v2026 changes how nodules are measured, classified, and followed up — which means every screening CT report template built on the old rules, whether dictated or AI-drafted, is now out of date until someone updates it.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: 'v2026', label: 'New Lung-RADS version', sub: 'released Nov 30, 2026' },
            { stat: '4 yrs', label: 'Since the last major update', sub: 'v2022 → v2026' },
            { stat: 'Whole mm', label: 'New nodule-size unit', sub: 'replaces decimal reporting' },
            { stat: '3', label: 'Prior versions since 2014', sub: '226 studies cite them, per ACR' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the ACR actually changed
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On November 30, 2026, the American College of Radiology released <a href="https://www.news-medical.net/news/20261130/ACR-releases-Lung-RADS-v2026-to-improve-lung-cancer-screening-accuracy.aspx" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Lung-RADS v2026</a>, an update to the Lung CT Screening Reporting &amp; Data System that standardizes how radiologists classify nodules found on low-dose CT lung cancer screening and recommend follow-up. <a href="https://www.acr.org/Clinical-Resources/Clinical-Tools-and-Reference/Reporting-and-Data-Systems/Lung-RADS" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">ACR notes</a> that Lung-RADS has been in clinical use for more than a decade across three prior versions, with 226 publications citing the system.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The headline changes, per <a href="https://www.news-medical.net/news/20261130/ACR-releases-Lung-RADS-v2026-to-improve-lung-cancer-screening-accuracy.aspx" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">ACR's release</a> and corroborating coverage in <a href="https://respiratory-therapy.com/products-treatment/diagnostics-testing/diagnostics/updated-acr-lung-cancer-screening-guidelines/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Respiratory Therapy</a>:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                <li><strong>Nodule size</strong> is now reported in whole millimeters, replacing decimal-millimeter reporting, and the <strong>definition of growth</strong> was updated to account for normal variability between CT measurements.</li>
                <li><strong>Category descriptions</strong> were rewritten to communicate the degree of cancer suspicion more precisely.</li>
                <li>Classification criteria were refined for certain <strong>ground-glass nodules</strong>, nodules <strong>in contact with the pleural surface</strong>, and <strong>atypical pulmonary cysts</strong>.</li>
                <li>Guidance now more clearly states <strong>when PET/CT is appropriate</strong> and recommends <strong>multidisciplinary discussion</strong> for specific clinical scenarios.</li>
                <li>ACR is separately developing a <strong>Lung-RADS Atlas</strong> with illustrated case examples intended to help radiologists apply the system consistently.</li>
              </ul>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Jared Christensen, MD, MBA, chair of the ACR Lung-RADS Committee, framed the update around what happens after a nodule is found: <a href="https://respiratory-therapy.com/products-treatment/diagnostics-testing/diagnostics/updated-acr-lung-cancer-screening-guidelines/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">"Lung cancer screening saves lives, but finding a nodule is only the beginning."</a> He added that <a href="https://www.news-medical.net/news/20261130/ACR-releases-Lung-RADS-v2026-to-improve-lung-cancer-screening-accuracy.aspx" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">"every improvement in how we identify, classify and follow suspicious findings has the potential to move a patient toward an earlier diagnosis."</a>
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                How v2026 compares to v2022
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Lung-RADS has changed before. The prior version, <a href="https://bioengineer.org/lung-rads-evolves-new-categories-volumetric-debates-and-ai-on-the-horizon/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">v2022</a>, introduced Category 0 for probable infectious or inflammatory findings and expanded the benign Category 2 classification to cover certain smooth-margined juxtapleural nodules. v2026 doesn't throw that structure out — it refines measurement, language, and a handful of specific nodule types sitting on top of it.
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Reporting element</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Lung-RADS v2022</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">Lung-RADS v2026</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#444] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Nodule size unit</td>
                      <td className="py-3 pr-4">Decimal millimeters</td>
                      <td className="py-3">Whole millimeters; revised growth definition</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Category descriptions</td>
                      <td className="py-3 pr-4">Numeric categories, general suspicion language</td>
                      <td className="py-3">Rewritten for clearer cancer-suspicion communication</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Ground-glass / pleural-contact nodules</td>
                      <td className="py-3 pr-4">v2022 criteria</td>
                      <td className="py-3">Refined classification criteria</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Atypical pulmonary cysts</td>
                      <td className="py-3 pr-4">Limited specific guidance</td>
                      <td className="py-3">Refined classification approach</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">PET/CT and multidisciplinary review</td>
                      <td className="py-3 pr-4">General guidance</td>
                      <td className="py-3">Clarified PET/CT criteria; MDT discussion recommended for select cases</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Supplementary guidance</td>
                      <td className="py-3 pr-4">None</td>
                      <td className="py-3">Illustrated Lung-RADS Atlas in development</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why this is a template problem, not just a reading-room memo
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                A radiologist can read ACR's release and understand the new rules in minutes. The report they produce can't update itself. Lung-RADS categories and management language are embedded in whatever actually generates the report — a dictation macro, a structured-reporting template inside the PACS or RIS, or the logic behind an AI drafting tool — and every one of those is a separate place the old version can keep living after the clinical guidance has moved on.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That makes a version change like this an operational compliance event, not a one-time clinical update. Three things follow for any site running CT lung cancer screening:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Audit every report source, not just the radiologist',
                    desc: "Dictation macros, PACS/RIS structured templates, and any AI report-drafting tool each need a separate confirmation that they reflect v2026 — a radiologist who knows the new rules can still be handed a template built on the old ones.",
                  },
                  {
                    title: 'Add a version check to AI vendor evaluation',
                    desc: 'For any site evaluating or already running an AI reporting tool for lung screening, "does the template already match the current Lung-RADS version" is now a concrete due-diligence question — not a general reassurance about "staying current." Ask how the vendor updates classification logic when ACR revises the standard, and how long that took for past versions.',
                  },
                  {
                    title: 'The cutover has to happen before the next read, not after',
                    desc: 'Lung-RADS versioning isn\'t something to patch retroactively. A report generated on v2022 logic the week v2026 takes effect is already noncompliant with current guidance — the fix has to land before the next screening CT, not after an audit or registry submission flags it.',
                  },
                  {
                    title: 'Partial updates are their own risk',
                    desc: 'A template that adopts the new category wording but still measures nodules in decimal millimeters, or vice versa, produces an internally inconsistent report. "Mostly updated" is not the same as updated.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of this is unique to Lung-RADS — the same exposure exists whenever a structured-reporting standard changes underneath an existing workflow, from BI-RADS to PE-RADS. Lung-RADS is simply the one changing right now, with a published effective date and a specific list of what moved.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This is exactly the kind of structured-reporting detail an AI CT reporting system has to track centrally rather than per site. xAID's foundation-model report drafts are generated from a single, centrally maintained reporting logic rather than site-by-site dictation macros, which is what keeps a classification-system change like Lung-RADS v2026 from quietly drifting out of sync across locations. That doesn't change who signs the report: every xAID preliminary still gets in-house radiologist review before it goes out ready-to-sign, and the client's reading radiologist signs the final.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is Lung-RADS and why did the ACR update it?',
                    a: "Lung-RADS (Lung CT Screening Reporting & Data System) is the American College of Radiology's standard for classifying and managing nodules found on low-dose CT lung cancer screening. ACR released Lung-RADS v2026 on November 30, 2026, saying the update reflects more than a decade of screening outcomes, published evidence, and expert consensus since the system launched in 2014.",
                  },
                  {
                    q: 'What specifically changed in Lung-RADS v2026?',
                    a: 'ACR now recommends reporting nodule size in whole millimeters rather than decimals, and it updated the definition of nodule growth to account for normal CT measurement variability. It also rewrote category descriptions to communicate the degree of cancer suspicion more clearly, refined how radiologists classify certain ground-glass nodules, pleural-contact nodules, and atypical pulmonary cysts, clarified when PET/CT is appropriate, and added a recommendation for multidisciplinary discussion in specific clinical scenarios.',
                  },
                  {
                    q: 'Does the Lung-RADS v2026 update affect AI-generated and dictated reports the same way?',
                    a: "Yes. Lung-RADS criteria live inside whatever tool produces the report — a dictation macro, a PACS/RIS structured-reporting template, or an AI report-drafting system — not in the radiologist's head alone. Any of those can lag the new version if the underlying template, macro set, or model logic hasn't been updated with the v2026 measurement rules, category language, and management recommendations.",
                  },
                  {
                    q: 'When should imaging centers confirm their reporting templates are updated?',
                    a: "Before the next screening CT is read. Lung-RADS versioning isn't backward-compatible in a way that can be patched after the fact — a report generated against v2022 logic on the day v2026 takes effect is already out of date. Centers and teleradiology groups should confirm with their dictation, PACS/RIS, and any AI reporting vendor that templates reflect v2026 before resuming screening reads, not after an audit flags the gap.",
                  },
                  {
                    q: 'Where does xAID fit into a Lung-RADS version update?',
                    a: "xAID's CT report drafts are generated from structured, centrally maintained logic rather than site-by-site dictation macros, which is what keeps a classification-system change like Lung-RADS v2026 from silently drifting out of sync across sites. Every preliminary still gets in-house radiologist review before it goes out ready-to-sign — the version update doesn't change who is accountable for the final report.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: American College of Radiology, Lung-RADS v2026, as reported by <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/american-college-radiology-issues-substantive-lung-rads-update" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, <a href="https://www.news-medical.net/news/20261130/ACR-releases-Lung-RADS-v2026-to-improve-lung-cancer-screening-accuracy.aspx" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">News-Medical</a>, and <a href="https://respiratory-therapy.com/products-treatment/diagnostics-testing/diagnostics/updated-acr-lung-cancer-screening-guidelines/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Respiratory Therapy</a>; prior-version detail via <a href="https://bioengineer.org/lung-rads-evolves-new-categories-volumetric-debates-and-ai-on-the-horizon/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">a review of Lung-RADS evolution</a>; ACR program statistics via <a href="https://www.acr.org/Clinical-Resources/Clinical-Tools-and-Reference/Reporting-and-Data-Systems/Lung-RADS" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">ACR's Lung-RADS resource page</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Keep screening reports aligned to the current standard"
          sub="xAID's report drafts run on centrally maintained reporting logic, reviewed in-house, and delivered ready for your radiologist to sign. Try it on 5 free studies."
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
              <Link to="/blog/lung-cancer-screening-ct-criteria/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Screening &amp; Capacity</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Lung Cancer Screening CT Criteria and Volume</div>
              </Link>
              <Link to="/blog/incidental-lung-nodule-malignancy-risk-ai/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">AI Malignancy Risk Models for Incidental Lung Nodules</div>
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

export default LungRadsUpdate;
