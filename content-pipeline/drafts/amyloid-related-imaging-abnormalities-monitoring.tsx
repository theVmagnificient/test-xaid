import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const AmyloidRelatedImagingAbnormalitiesMonitoring = () => {
  const post = {
    title: 'A New Stroke Guideline Just Formalized ARIA Monitoring on MRI',
    dateIso: '2026-12-18',
    date: 'December 18, 2026',
    category: 'Screening & Capacity',
    readingTime: 8,
    description: "The AHA/ASA's new intracerebral hemorrhage guideline gives MRI monitoring for Alzheimer's drug-related bleeds a formal Class IIa recommendation — on top of an already-mandatory scan schedule and a patient volume that's still climbing fast.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Amyloid-Related Imaging Abnormalities Monitoring | xAID</title>
        <meta name="description" content="A new AHA/ASA stroke guideline formalizes MRI for ARIA monitoring, on top of a mandatory scan schedule and growing patient volume behind Alzheimer's drugs." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Amyloid-Related Imaging Abnormalities Monitoring | xAID" />
        <meta property="og:description" content="A new AHA/ASA stroke guideline formalizes MRI for ARIA monitoring, on top of a mandatory scan schedule and growing patient volume behind Alzheimer's drugs." />
        <meta property="og:url" content="https://xaid.ai/blog/amyloid-related-imaging-abnormalities-monitoring" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Amyloid-Related Imaging Abnormalities Monitoring | xAID" />
        <meta name="twitter:description" content="A new AHA/ASA stroke guideline formalizes MRI for ARIA monitoring, on top of a mandatory scan schedule and growing patient volume behind Alzheimer's drugs." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/amyloid-related-imaging-abnormalities-monitoring" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/amyloid-related-imaging-abnormalities-monitoring",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "amyloid-related imaging abnormalities monitoring, ARIA MRI, lecanemab MRI monitoring, donanemab MRI schedule, Alzheimer's drug brain bleed MRI"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is ARIA monitoring and why does it require MRI?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "ARIA stands for amyloid-related imaging abnormalities, the main safety signal associated with the anti-amyloid monoclonal antibodies lecanemab (Leqembi) and donanemab (Kisunla), used to treat early Alzheimer's disease. ARIA shows up as two patterns: ARIA-E (brain edema or effusions) and ARIA-H (microhemorrhages or superficial siderosis). MRI — not PET — is the modality able to detect both patterns, which is why FDA labeling and imaging guidelines rely on serial MRI for ARIA monitoring rather than amyloid PET."
              }
            },
            {
              "@type": "Question",
              "name": "What does the new AHA/ASA stroke guideline say about ARIA?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The American Heart Association/American Stroke Association's 2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage, published December 17, 2026 in the journal Stroke, gives a Class IIa recommendation: in patients with a spontaneous brain bleed who have recent or ongoing treatment with an anti-amyloid monoclonal antibody, it is reasonable to obtain an MRI with gradient-recalled echo or susceptibility-weighted imaging to identify ARIA. The guideline frames this as helping emergency teams pinpoint the cause of a bleed, not as a reason to avoid the drugs."
              }
            },
            {
              "@type": "Question",
              "name": "How many MRIs does ARIA monitoring actually require per patient?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Under current FDA labeling, lecanemab requires a baseline MRI plus monitoring scans before the 3rd, 5th, 7th and 14th infusions — the 3rd-infusion scan was added by the FDA in August 2025 after a safety review of 101 serious ARIA-E cases, including 6 deaths. Donanemab requires a baseline MRI plus scans before the 2nd, 3rd, 4th and 7th infusions. That's a minimum of four to five monitoring MRIs in a patient's first year of treatment, each needing a radiologist's read before the next infusion can proceed."
              }
            },
            {
              "@type": "Question",
              "name": "Is the patient volume behind ARIA monitoring actually growing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. A nationwide analysis of Epic health-system data covering more than 289 million patients found the number of patients on lecanemab or donanemab grew from fewer than 250 in August 2023 to 3,402 by November 2024. A separate real-world claims study found ARIA develops in roughly 34% of patients on these drugs within 180 days of starting treatment, versus under 8% on older oral Alzheimer's medications — meaning a large share of the mandatory monitoring scans come back with a finding that needs a careful, structured report, not a quick negative read."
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
                Screening &amp; Capacity
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              A new stroke guideline just formalized<br />
              <span className="text-white/60">ARIA monitoring on MRI — and the scan count keeps rising</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              Anti-amyloid Alzheimer's drugs already come with a mandatory serial-MRI monitoring schedule. A new AHA/ASA guideline just gave MRI for amyloid-related imaging abnormalities a formal place in stroke-care protocols — on top of a patient volume that's still climbing and a scan schedule the FDA itself expanded last year.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '12.6–31%', label: 'ARIA incidence in trials', sub: 'lecanemab to donanemab' },
            { stat: '3,402', label: 'Patients on therapy', sub: 'nationwide, as of Nov 2024' },
            { stat: '4–5', label: 'Mandatory MRIs, year one', sub: 'per current FDA label schedule' },
            { stat: 'Class IIa', label: 'New ICH-MRI recommendation', sub: 'AHA/ASA guideline, Dec 2026' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the new guideline actually adds
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On December 17, 2026, the American Heart Association/American Stroke Association published its <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000541" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage</a> in the journal <em>Stroke</em>, replacing the 2022 version, as first flagged in this context by <a href="https://radiologybusiness.com/topics/medical-imaging/neuroimaging/updated-stroke-guideline-highlights-mris-role-assessing-alzheimers-treatment-related-bleeds" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>. Most of the guideline is about speed — standardized "Code ICH" pathways, blood-pressure targets, faster neurosurgical consultation. But it also contains a specific, new recommendation for a growing patient population: people who develop a brain bleed while on an anti-amyloid monoclonal antibody for Alzheimer's disease.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The guideline gives a Class IIa recommendation — "reasonable" — that in patients with spontaneous intracerebral hemorrhage and recent or ongoing treatment with an amyloid-β-targeting monoclonal antibody, clinicians obtain an MRI with gradient-recalled echo or susceptibility-weighted imaging to identify ARIA. As the <a href="https://newsroom.heart.org/news/new-stroke-guideline-calls-for-faster-diagnosis-coordinated-treatment-of-bleeding-strokes" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">AHA's own announcement</a> puts it, the point of the specialized MRI is "to help emergency teams identify potential complications and determine the cause of the bleeding, not to discourage people with Alzheimer's from taking these medications."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That distinction matters because ARIA is an MRI-defined entity, not a PET-defined one. ARIA presents as two separate patterns — ARIA-E (edema or sulcal effusions) and ARIA-H (microhemorrhages or superficial siderosis) — and amyloid PET, the scan used to confirm eligibility for these drugs in the first place, cannot see either one. There's also a sharper clinical stake behind the recommendation: patients on anti-amyloid therapy who develop stroke-like symptoms can be mistaken for an acute ischemic stroke on a standard CT stroke protocol, and treating ARIA-E with thrombolytics has produced fatal hemorrhage in reported cases — a risk a related 2025 AHA science advisory on <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000480" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">vascular neurology considerations for antiamyloid immunotherapy</a> addresses directly by recommending an emergent MRI whenever the differential includes stroke versus ARIA.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The monitoring schedule was already mandatory — and the FDA just grew it
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The ICH guideline is new, but serial MRI monitoring for ARIA is not. It's been baked into FDA labeling since lecanemab and donanemab reached the market, and the schedule has only gotten denser. Here's what a single patient's first year of treatment requires today:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">Lecanemab (Leqembi)</h3>
                  <p className="text-[#666] text-[15px] leading-[1.65] font-light">
                    Baseline MRI, then monitoring MRIs before the 3rd, 5th, 7th and 14th infusions. The 3rd-infusion scan is a recent addition: the FDA announced it in an <a href="https://www.fda.gov/drugs/drug-safety-communications/fda-recommend-additional-earlier-mri-monitoring-patients-alzheimers-disease-taking-leqembi-lecanemab" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">August 2025 drug safety communication</a> after reviewing 101 serious ARIA-E cases, including 6 deaths — most of which developed within the first several infusions.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">Donanemab (Kisunla)</h3>
                  <p className="text-[#666] text-[15px] leading-[1.65] font-light">
                    Baseline MRI, then monitoring MRIs before the 2nd, 3rd, 4th and 7th infusions, with enhanced clinical vigilance for ARIA recommended through the first 24 weeks of treatment (six doses).
                  </p>
                </div>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's a minimum of four to five monitoring MRIs in a patient's first year, on top of the baseline scan and any unscheduled MRI triggered by new symptoms — and every one of them needs a radiologist's read, usually on a tight turnaround, because the next infusion is typically held until the scan has been cleared.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">
                ARIA incidence by drug, per pivotal trial data
              </h2>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">Drug (trial)</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">ARIA-E</th>
                      <th className="py-3 text-[#0D0D0D] text-sm font-medium">ARIA-H</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Lecanemab (CLARITY-AD)', '12.6%', '17.3%'],
                      ['Donanemab (TRAILBLAZER-ALZ 2)', '24%', '31%'],
                      ['Aducanumab, high-dose (discontinued)', '~35%', '~28%'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        <td className="py-3 pr-4 text-[#444] text-[15px] font-light">{row[0]}</td>
                        <td className="py-3 pr-4 text-[#444] text-[15px] font-light">{row[1]}</td>
                        <td className="py-3 text-[#444] text-[15px] font-light">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mb-8">
                Overall (not symptomatic) incidence in each drug's pivotal trial population, per the Alzheimer's Association ARIA workgroup's 2026 update, cited below. Symptomatic ARIA is far less common — roughly 2.8% of lecanemab patients and 5.8% of donanemab patients in trials — but asymptomatic ARIA still requires a structured report and, often, a treatment-hold decision.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The volume curve behind the schedule
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                A nationwide analysis of Epic health-system data covering more than 289 million patients, published in <em>Alzheimer's &amp; Dementia</em>, found the number of patients on lecanemab or donanemab grew from fewer than <strong>250</strong> in August 2023 to <strong>3,402</strong> by November 2024 — <strong>3,242</strong> on lecanemab and <strong>160</strong> on donanemab, a roughly 14-fold increase in about 15 months (see the <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12726518/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">study on PubMed Central</a>). That snapshot is already more than a year old, and it predates donanemab's wider adoption, broader insurance coverage, and an FDA-approved subcutaneous at-home starting dose for lecanemab, <a href="https://www.eisai.com/news/2026/news202640.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">cleared in July 2026</a> — all of which point toward a larger cohort, not a smaller one, since this guideline took effect.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                A separate real-world claims study published in the <em>Journal of Managed Care &amp; Specialty Pharmacy</em> found that ARIA developed in roughly <strong>34.3%</strong> of patients on a monoclonal antibody within 180 days of starting treatment, compared with under <strong>8%</strong> of patients on older oral Alzheimer's medications — a nearly <strong>4.65-fold</strong> higher cumulative hazard (see the <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13020393/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">study on PubMed Central</a>). Put the two findings together: a fast-growing patient population, each on a four-to-five-scan mandatory monitoring schedule, with roughly a third of them producing a scan that needs more than a quick negative read.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                An already-strained neuroimaging pipeline
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                ARIA monitoring isn't landing on a reporting pipeline with spare capacity. Brain MRI volume has been climbing across several unrelated surveillance programs at once: <Link to="/blog/7t-mri-ms-lesion-reporting-time/" className="text-xaid-blue-strong underline underline-offset-2">higher-field MRI is finding more MS lesions to count and report</Link>, <Link to="/blog/portable-mri-icu-reporting-bottleneck/" className="text-xaid-blue-strong underline underline-offset-2">portable MRI is adding bedside ICU scans</Link>, and lung cancer screening continues to expand CT volume on the chest side of the same radiology departments. ARIA reads add their own specific burden on top of that: each one typically requires comparison against a prior monitoring MRI, a severity grading of any edema or hemorrhage found, and a same-day turnaround, because an infusion center is usually waiting on the result before proceeding with the next dose.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of that is a radiologist competence problem — it's a volume-and-time problem, arriving in a modality (neuro MRI) and a reading pattern (recurring, comparative, time-sensitive) that most imaging departments weren't built around before 2023.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                xAID's structured-reporting approach is built for exactly this kind of recurring, comparison-heavy imaging: a report drafted the moment a scan lands, with prior-study comparison and a clear, structured summary of any finding, so the radiologist opens a ready-to-sign draft instead of a blank worklist — with xAID's in-house radiologist reviewing every preliminary and the client's reading radiologist signing the final. A monitoring schedule that's already mandatory, and now formally recognized in stroke-care guidelines, is not going to get lighter from here.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is ARIA monitoring and why does it require MRI?',
                    a: "ARIA stands for amyloid-related imaging abnormalities, the main safety signal associated with the anti-amyloid monoclonal antibodies lecanemab (Leqembi) and donanemab (Kisunla), used to treat early Alzheimer's disease. ARIA shows up as two patterns: ARIA-E (brain edema or effusions) and ARIA-H (microhemorrhages or superficial siderosis). MRI — not PET — is the modality able to detect both patterns, which is why FDA labeling and imaging guidelines rely on serial MRI for ARIA monitoring rather than amyloid PET.",
                  },
                  {
                    q: 'What does the new AHA/ASA stroke guideline say about ARIA?',
                    a: "The American Heart Association/American Stroke Association's 2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage, published December 17, 2026 in the journal Stroke, gives a Class IIa recommendation: in patients with a spontaneous brain bleed who have recent or ongoing treatment with an anti-amyloid monoclonal antibody, it is reasonable to obtain an MRI with gradient-recalled echo or susceptibility-weighted imaging to identify ARIA. The guideline frames this as helping emergency teams pinpoint the cause of a bleed, not as a reason to avoid the drugs.",
                  },
                  {
                    q: 'How many MRIs does ARIA monitoring actually require per patient?',
                    a: "Under current FDA labeling, lecanemab requires a baseline MRI plus monitoring scans before the 3rd, 5th, 7th and 14th infusions — the 3rd-infusion scan was added by the FDA in August 2025 after a safety review of 101 serious ARIA-E cases, including 6 deaths. Donanemab requires a baseline MRI plus scans before the 2nd, 3rd, 4th and 7th infusions. That's a minimum of four to five monitoring MRIs in a patient's first year of treatment, each needing a radiologist's read before the next infusion can proceed.",
                  },
                  {
                    q: 'Is the patient volume behind ARIA monitoring actually growing?',
                    a: "Yes. A nationwide analysis of Epic health-system data covering more than 289 million patients found the number of patients on lecanemab or donanemab grew from fewer than 250 in August 2023 to 3,402 by November 2024. A separate real-world claims study found ARIA develops in roughly 34% of patients on these drugs within 180 days of starting treatment, versus under 8% on older oral Alzheimer's medications — meaning a large share of the mandatory monitoring scans come back with a finding that needs a careful, structured report, not a quick negative read.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/medical-imaging/neuroimaging/updated-stroke-guideline-highlights-mris-role-assessing-alzheimers-treatment-related-bleeds" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, the AHA/ASA's <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000541" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage</a> (<em>Stroke</em>, Dec. 17, 2026), the <a href="https://newsroom.heart.org/news/new-stroke-guideline-calls-for-faster-diagnosis-coordinated-treatment-of-bleeding-strokes" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">AHA newsroom announcement</a>, the AHA's <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000480" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">science advisory on vascular neurology considerations for antiamyloid immunotherapy</a>, the FDA's <a href="https://www.fda.gov/drugs/drug-safety-communications/fda-recommend-additional-earlier-mri-monitoring-patients-alzheimers-disease-taking-leqembi-lecanemab" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">August 2025 drug safety communication on lecanemab MRI monitoring</a>, the Alzheimer's Association ARIA workgroup's <a href="https://doi.org/10.1002/alz.71361" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">2026 update in Alzheimer's &amp; Dementia</a>, a nationwide <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12726518/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Epic Cosmos cohort study</a>, a <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13020393/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">real-world ARIA/health-resource-utilization study</a> in the <em>Journal of Managed Care &amp; Specialty Pharmacy</em>, and <a href="https://www.eisai.com/news/2026/news202640.html" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Eisai's July 2026 approval announcement</a> for the lecanemab subcutaneous starting dose. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="More monitoring MRIs need more reporting throughput, not just more radiologists"
          sub="xAID drafts a structured, comparison-ready report the moment a scan lands. Try it on 5 free studies."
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
              <Link to="/blog/7t-mri-ms-lesion-reporting-time/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Workflow &amp; Throughput</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">7T MRI Finds 27% More MS Lesions. That's More to Report, Not Just More to Detect</div>
              </Link>
              <Link to="/blog/portable-mri-icu-reporting-bottleneck/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Portable MRI Is Safe at the ICU Bedside. The Reporting Wait Isn't Solved.</div>
              </Link>
              <Link to="/blog/mobile-lung-cancer-screening-reporting-capacity/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">A $4M Mobile Lung Screening Fleet Is Great Access Policy — and a Reporting Problem</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AmyloidRelatedImagingAbnormalitiesMonitoring;
