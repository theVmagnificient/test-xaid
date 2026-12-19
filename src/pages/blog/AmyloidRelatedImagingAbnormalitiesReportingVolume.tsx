import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const AmyloidRelatedImagingAbnormalitiesReportingVolume = () => {
  const post = {
    title: 'ARIA Monitoring Is Quietly Becoming a Neuro-MRI Reporting Capacity Problem',
    dateIso: '2026-12-19',
    date: 'December 19, 2026',
    category: 'Screening & Capacity',
    readingTime: 8,
    description: "Every patient started on an anti-amyloid Alzheimer's drug now comes with a mandatory four-to-five-scan MRI schedule to monitor for amyloid-related imaging abnormalities (ARIA). The patient population is growing fast, a third of scans come back positive, and a new stroke guideline just added unscheduled reads on top.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Amyloid-Related Imaging Abnormalities: MRI Volume | xAID</title>
        <meta name="description" content="Anti-amyloid Alzheimer's drugs require 4-5 mandatory MRIs per patient to monitor for amyloid-related imaging abnormalities, and patient volume is growing fast." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Amyloid-Related Imaging Abnormalities: MRI Volume | xAID" />
        <meta property="og:description" content="Anti-amyloid Alzheimer's drugs require 4-5 mandatory MRIs per patient to monitor for amyloid-related imaging abnormalities, and patient volume is growing fast." />
        <meta property="og:url" content="https://xaid.ai/blog/amyloid-related-imaging-abnormalities-reporting-volume" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Amyloid-Related Imaging Abnormalities: MRI Volume | xAID" />
        <meta name="twitter:description" content="Anti-amyloid Alzheimer's drugs require 4-5 mandatory MRIs per patient to monitor for amyloid-related imaging abnormalities, and patient volume is growing fast." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/amyloid-related-imaging-abnormalities-reporting-volume" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/amyloid-related-imaging-abnormalities-reporting-volume",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "amyloid-related imaging abnormalities, ARIA MRI reporting, lecanemab MRI monitoring, donanemab MRI schedule, neuro-MRI reporting capacity"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How many MRIs does amyloid-related imaging abnormalities (ARIA) monitoring require per patient?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Under current FDA labeling, a patient starting lecanemab (Leqembi) needs a baseline MRI plus monitoring scans before the 3rd, 5th, 7th and 14th infusions — the 3rd-infusion scan was added in an August 2025 FDA safety communication after a review of 101 serious ARIA-E cases, including 6 deaths. Donanemab (Kisunla) requires a baseline MRI plus scans before the 2nd, 3rd, 4th and 7th infusions. That is a minimum of four to five monitoring MRIs in a patient's first year, each needing a radiologist's read before the next infusion can proceed."
              }
            },
            {
              "@type": "Question",
              "name": "Is the patient population behind ARIA monitoring actually growing?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, quickly. A nationwide analysis of Epic health-system data covering more than 289 million patients found the number of people on lecanemab or donanemab grew from fewer than 250 in August 2023 to 3,402 by November 2024 — roughly a 14-fold increase in about 15 months. That snapshot predates broader donanemab adoption and an FDA-cleared, at-home subcutaneous lecanemab starting dose approved in July 2026, both of which point toward a larger cohort since."
              }
            },
            {
              "@type": "Question",
              "name": "What share of ARIA monitoring MRIs actually come back positive?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A meaningful share. In pivotal trials, overall ARIA incidence (not just symptomatic cases) ran from about 12.6% ARIA-E and 17.3% ARIA-H for lecanemab up to 24% ARIA-E and 31% ARIA-H for donanemab. A separate real-world claims study found ARIA developed in roughly 34% of patients on these drugs within 180 days of starting treatment, versus under 8% on older oral Alzheimer's medications. Each positive scan needs a severity grading, not just a flag."
              }
            },
            {
              "@type": "Question",
              "name": "What does the new AHA/ASA stroke guideline add to ARIA monitoring?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The American Heart Association/American Stroke Association's 2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage, published December 17, 2026 in the journal Stroke, gives a Class IIa recommendation to use MRI with gradient-recalled echo or susceptibility-weighted imaging to work up a brain bleed in a patient on an anti-amyloid monoclonal antibody, rather than CT alone, so clinicians can rule out ARIA before treatment decisions like thrombolysis. That adds unscheduled, time-pressured emergency reads on top of the already-mandatory outpatient monitoring schedule."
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
              ARIA monitoring is quietly becoming<br />
              <span className="text-white/60">a neuro-MRI reporting capacity problem</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              Every patient started on an anti-amyloid Alzheimer's drug arrives with a built-in MRI schedule: four to five mandatory monitoring scans in the first year, each one gating the next infusion. The patient population behind that schedule has grown roughly 14-fold in under two years — and a new stroke guideline just added unscheduled reads on top.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '14x', label: 'Patient growth, 15 months', sub: '<250 to 3,402 nationwide' },
            { stat: '4–5', label: 'Mandatory MRIs, year one', sub: 'per current FDA label schedule' },
            { stat: '~34%', label: 'Develop ARIA by day 180', sub: 'vs under 8% on oral therapies' },
            { stat: '95.2%', label: 'ARIA events caught', sub: 'by scheduled surveillance MRI' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A patient population that grew 14-fold in 15 months
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Start with the volume curve, because it's the part of this story that isn't about guidelines at all. A nationwide analysis of Epic health-system data covering more than 289 million patients, published in <em>Alzheimer's &amp; Dementia</em>, found the number of people on an anti-amyloid monoclonal antibody — lecanemab or donanemab — grew from fewer than <strong>250</strong> in August 2023 to <strong>3,402</strong> by November 2024: <strong>3,242</strong> on lecanemab and <strong>160</strong> on donanemab (see the <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12726518/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">study on PubMed Central</a>). That's roughly a 14-fold increase in just over a year, in the earliest phase of adoption.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That snapshot is already more than a year stale, and every development since points the same direction. Donanemab adoption has broadened as prescribers gained experience with it, insurance coverage has expanded, and in July 2026 the FDA <a href="https://www.eisai.com/news/2026/news202640.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">cleared an at-home, subcutaneous starting dose for lecanemab</a> — removing an infusion-center visit as a bottleneck to starting treatment. None of that shrinks the population behind the monitoring schedule. It grows it.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Each patient is a built-in four-to-five-scan commitment
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Unlike most imaging growth stories, this one isn't driven by a single new screening indication — it's driven by a monitoring schedule that FDA labeling makes mandatory for every patient, on a clock set by the infusion calendar, not the radiology department's capacity. Here's what one patient's first year requires today:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">Lecanemab (Leqembi)</h3>
                  <p className="text-[#666] text-[15px] leading-[1.65] font-light">
                    Baseline MRI, then monitoring MRIs before the 3rd, 5th, 7th and 14th infusions. The 3rd-infusion scan is a recent addition: the FDA announced it in an <a href="https://www.fda.gov/drugs/drug-safety-communications/fda-recommend-additional-earlier-mri-monitoring-patients-alzheimers-disease-taking-leqembi-lecanemab" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">August 2025 drug safety communication</a> after reviewing 101 serious ARIA-E cases, including 6 deaths.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-5">
                  <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">Donanemab (Kisunla)</h3>
                  <p className="text-[#666] text-[15px] leading-[1.65] font-light">
                    Baseline MRI, then monitoring MRIs before the 2nd, 3rd, 4th and 7th infusions, with enhanced clinical vigilance for ARIA through the first 24 weeks of treatment (six doses), per the <a href="https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=190352d4-ef62-4679-b4fa-e846e2766afa&type=display" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Kisunla prescribing information</a>.
                  </p>
                </div>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's four to five monitoring MRIs per patient before year one is out, on top of the baseline scan — and every one of them needs a radiologist's read on a tight turnaround, because the next infusion is typically held until the prior scan has been cleared. Multiply that fixed per-patient scan count by a population that's grown 14-fold, and the math is not a hypothetical capacity problem. It's already compounding.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">
                A third of those scans don't come back clean
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Volume alone would be manageable if most of these scans were quick negative reads. They aren't. A real-world claims study published in the <em>Journal of Managed Care &amp; Specialty Pharmacy</em> found that ARIA developed in roughly <strong>34%</strong> of patients on a monoclonal antibody within 180 days of starting treatment, compared with under <strong>8%</strong> of patients on older oral Alzheimer's medications (see the <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13020393/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">study on PubMed Central</a>). Pivotal-trial data, summarized in the Alzheimer's Association ARIA workgroup's 2026 update, shows a similar pattern by drug:
              </p>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">Drug (pivotal trial)</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">ARIA-E</th>
                      <th className="py-3 text-[#0D0D0D] text-sm font-medium">ARIA-H</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Lecanemab (CLARITY-AD)', '12.6%', '17.3%'],
                      ['Donanemab (TRAILBLAZER-ALZ 2)', '24%', '31%'],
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
                Overall (not just symptomatic) incidence in each drug's pivotal trial population, per the Alzheimer's Association ARIA workgroup's 2026 update in <em>Alzheimer's &amp; Dementia</em>, cited below. Separately, scheduled surveillance MRI has been reported to capture about <strong>95.2%</strong> of ARIA events (see this <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13518372/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">lecanemab/donanemab cohort study</a>), which is the operational case for keeping the monitoring schedule — but it also means the scans are doing real diagnostic work, not a formality. A positive finding isn't a quick flag: it requires a severity grading — mild, moderate, or severe, based on the count of new microhemorrhages or extent of edema — and often a same-day hold/continue decision on the next infusion.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Now add a new guideline that puts unscheduled reads on the clock too
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On top of that outpatient monitoring load, the American Heart Association/American Stroke Association's <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000541" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage</a>, published December 17, 2026 in the journal <em>Stroke</em> and replacing the 2022 version, gives ARIA its own recommendation for the emergency setting, as first flagged in this context by <a href="https://radiologybusiness.com/topics/medical-imaging/neuroimaging/updated-stroke-guideline-highlights-mris-role-assessing-alzheimers-treatment-related-bleeds" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>. The guideline gives a Class IIa ("reasonable") recommendation to use MRI with gradient-recalled echo or susceptibility-weighted imaging (plus MR angiography/venography) to work up the cause of a spontaneous brain bleed when CT angiography is negative — a workup the guideline explicitly extends to patients on recent or ongoing anti-amyloid antibody treatment, given the added possibility of ARIA, rather than relying on CT alone.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The reason isn't academic: ARIA-E can mimic acute ischemic stroke, and treating it with thrombolytics has produced fatal hemorrhage in reported cases — a risk a related 2025 AHA science advisory on <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000480" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">vascular neurology considerations for antiamyloid immunotherapy</a> addresses directly. For a reporting pipeline, that means the same growing patient population now generates not just scheduled monitoring scans, but unscheduled, stat-priority MRIs read under even tighter time pressure, since a thrombolysis decision may be waiting on the result.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of this is a radiologist-skill problem — it's a volume-and-clock problem, landing in a reading pattern (recurring, comparison-heavy, time-sensitive) that most neuroimaging pipelines weren't sized for before 2023. xAID's structured-reporting approach is built for exactly that pattern: a report drafted the moment a scan lands, with prior-study comparison and a structured summary of any finding, so the radiologist opens a ready-to-sign draft instead of a blank worklist — with xAID's in-house radiologist reviewing every preliminary and the client's reading radiologist signing the final. A monitoring schedule that's already mandatory, feeding a population still growing double-digit multiples, is not a volume problem that resolves on its own.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'How many MRIs does amyloid-related imaging abnormalities (ARIA) monitoring require per patient?',
                    a: "Under current FDA labeling, a patient starting lecanemab (Leqembi) needs a baseline MRI plus monitoring scans before the 3rd, 5th, 7th and 14th infusions — the 3rd-infusion scan was added in an August 2025 FDA safety communication after a review of 101 serious ARIA-E cases, including 6 deaths. Donanemab (Kisunla) requires a baseline MRI plus scans before the 2nd, 3rd, 4th and 7th infusions. That is a minimum of four to five monitoring MRIs in a patient's first year, each needing a radiologist's read before the next infusion can proceed.",
                  },
                  {
                    q: 'Is the patient population behind ARIA monitoring actually growing?',
                    a: "Yes, quickly. A nationwide analysis of Epic health-system data covering more than 289 million patients found the number of people on lecanemab or donanemab grew from fewer than 250 in August 2023 to 3,402 by November 2024 — roughly a 14-fold increase in about 15 months. That snapshot predates broader donanemab adoption and an FDA-cleared, at-home subcutaneous lecanemab starting dose approved in July 2026, both of which point toward a larger cohort since.",
                  },
                  {
                    q: 'What share of ARIA monitoring MRIs actually come back positive?',
                    a: "A meaningful share. In pivotal trials, overall ARIA incidence (not just symptomatic cases) ran from about 12.6% ARIA-E and 17.3% ARIA-H for lecanemab up to 24% ARIA-E and 31% ARIA-H for donanemab. A separate real-world claims study found ARIA developed in roughly 34% of patients on these drugs within 180 days of starting treatment, versus under 8% on older oral Alzheimer's medications. Each positive scan needs a severity grading, not just a flag.",
                  },
                  {
                    q: 'What does the new AHA/ASA stroke guideline add to ARIA monitoring?',
                    a: "The American Heart Association/American Stroke Association's 2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage, published December 17, 2026 in the journal Stroke, gives a Class IIa recommendation to use MRI with gradient-recalled echo or susceptibility-weighted imaging to work up a brain bleed in a patient on an anti-amyloid monoclonal antibody, rather than CT alone, so clinicians can rule out ARIA before treatment decisions like thrombolysis. That adds unscheduled, time-pressured emergency reads on top of the already-mandatory outpatient monitoring schedule.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/medical-imaging/neuroimaging/updated-stroke-guideline-highlights-mris-role-assessing-alzheimers-treatment-related-bleeds" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, the AHA/ASA's <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000541" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">2026 Guideline for the Management of Spontaneous Intracerebral Hemorrhage</a> (<em>Stroke</em>, Dec. 17, 2026), the AHA's <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000480" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">science advisory on vascular neurology considerations for antiamyloid immunotherapy</a>, the FDA's <a href="https://www.fda.gov/drugs/drug-safety-communications/fda-recommend-additional-earlier-mri-monitoring-patients-alzheimers-disease-taking-leqembi-lecanemab" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">August 2025 drug safety communication on lecanemab MRI monitoring</a>, the Alzheimer's Association ARIA workgroup's <a href="https://doi.org/10.1002/alz.71361" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">2026 update in Alzheimer's &amp; Dementia</a>, a nationwide <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12726518/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Epic Cosmos cohort study</a>, a real-world <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13020393/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">ARIA/health-resource-utilization study</a> in the <em>Journal of Managed Care &amp; Specialty Pharmacy</em>, the <a href="https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=190352d4-ef62-4679-b4fa-e846e2766afa&type=display" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Kisunla (donanemab) prescribing information</a>, a <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13518372/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">lecanemab/donanemab surveillance-MRI cohort study</a>, and <a href="https://www.eisai.com/news/2026/news202640.html" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Eisai's July 2026 approval announcement</a> for the lecanemab subcutaneous starting dose. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="A growing monitoring population needs reporting throughput, not just more radiologists"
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
              <Link to="/blog/brain-metastases-mri-lung-cancer-surveillance/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Screening &amp; Capacity</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">A Practice-Changing Trial Just Traded One Radiation Course for Six MRI Scans</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AmyloidRelatedImagingAbnormalitiesReportingVolume;
