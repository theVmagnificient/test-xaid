import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const InterstitialLungDiseaseCtFindingsSmokers = () => {
  const post = {
    title: 'The CT Changes That Show Up Before Interstitial Lung Disease',
    dateIso: '2026-12-12',
    date: 'December 12, 2026',
    category: 'Research & Evidence',
    readingTime: 7,
    description: "A study presented at RSNA 2026 tracked serial CT scans in patients with pathologically confirmed smoking-related lung fibrosis — finding progression even in scans radiologists had read as normal. The detection question is answered; consistent reporting of the subtle finding is next.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>CT Changes Before Interstitial Lung Disease | xAID</title>
        <meta name="description" content="An RSNA 2026 study tracked CT scans in smokers with confirmed lung fibrosis, finding progression even from scans read as normal. What it means for CT reporting." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="CT Changes Before Interstitial Lung Disease | xAID" />
        <meta property="og:description" content="An RSNA 2026 study tracked CT scans in smokers with confirmed lung fibrosis, finding progression even from scans read as normal. What it means for CT reporting." />
        <meta property="og:url" content="https://xaid.ai/blog/interstitial-lung-disease-ct-findings-smokers" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CT Changes Before Interstitial Lung Disease | xAID" />
        <meta name="twitter:description" content="An RSNA 2026 study tracked CT scans in smokers with confirmed lung fibrosis, finding progression even from scans read as normal. What it means for CT reporting." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <link rel="canonical" href="https://xaid.ai/blog/interstitial-lung-disease-ct-findings-smokers" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/interstitial-lung-disease-ct-findings-smokers" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/interstitial-lung-disease-ct-findings-smokers",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "interstitial lung disease ct, smoking-related interstitial lung fibrosis, interstitial lung abnormalities, SRIF, RSNA 2026, incidental CT findings"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did the RSNA 2026 study find about CT changes before interstitial lung disease?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Researchers at Mass General Brigham retrospectively reviewed serial CT scans from 132 patients with pathologically confirmed smoking-related interstitial lung fibrosis (SRIF). Among patients whose baseline CT showed no visible interstitial lung abnormalities, 15% went on to show progression on later scans. Among patients who already had abnormalities at baseline, 55% progressed and 38% stayed stable."
              }
            },
            {
              "@type": "Question",
              "name": "What CT findings predict progression toward smoking-related interstitial lung disease?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The study found that reticulation present on baseline CT was a significant predictor of progression on follow-up imaging, and traction bronchiectasis at baseline also showed strong predictive potential. The researchers also tracked emphysema, interstitial thickening within emphysema, dilated air spaces in the posterior lower lobes, and ground-glass abnormalities."
              }
            },
            {
              "@type": "Question",
              "name": "What is smoking-related interstitial lung fibrosis (SRIF)?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "SRIF is a histologic pattern of lung scarring associated with smoking, often found incidentally when pathologists examine lung tissue removed during surgery for another reason, such as lung cancer resection. The RSNA 2026 research found it can exist before it is visible as an interstitial lung abnormality on CT, suggesting it is an under-recognized marker of susceptibility to fibrotic lung disease."
              }
            },
            {
              "@type": "Question",
              "name": "Why does this research matter for radiology reporting, not just detection?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "As more studies identify subtle, pre-clinical CT signatures that precede disease, the hard part shifts from whether a finding is visible to whether it is described the same way, by every reader, on every scan, so it can be tracked over time. Reticulation, ground-glass abnormality, and traction bronchiectasis are already visible on millions of chest CTs; the bottleneck is consistent, structured reporting of them."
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
                Research &amp; Evidence
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              The CT changes that show up<br />
              <span className="text-white/60">before interstitial lung disease does</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              New research presented at RSNA 2026 tracked smokers with pathologically confirmed lung fibrosis over serial CT scans — and found progression even in patients whose baseline scan looked unremarkable. The imaging signal exists before the disease does. The question is whether reporting keeps up with it.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '132', label: 'Patients with confirmed SRIF', sub: 'serial CT, RSNA 2026 study' },
            { stat: '15%', label: 'Progressed from a normal CT', sub: 'no baseline abnormality' },
            { stat: '55%', label: 'Progressed with baseline ILA', sub: 'vs 38% stable' },
            { stat: '8%', label: 'Of smokers have ILA on CT', sub: 'COPDGene, NEJM 2011' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the study actually looked at
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                At RSNA's 2026 annual meeting in Chicago, Tracy El Kroury, MD, of the division of thoracic imaging at Mass General Brigham, presented a retrospective analysis built around a specific population: 132 patients with <strong>pathologically confirmed smoking-related interstitial lung fibrosis (SRIF)</strong> — a histologic scarring pattern typically found incidentally when a pathologist examines lung tissue removed during surgery for another reason, such as lung cancer resection, as reported by <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/study-identifies-ct-changes-preceding-smoking-related-interstitial-lung-disease" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Because every patient in the cohort had multiple CT exams spanning time before and after their operation, the researchers could do something a single cross-sectional read never can: watch the same lungs change. They scored each scan for six specific CT features — emphysema, interstitial thickening within emphysema, dilated air spaces in the posterior lower lobes, ground-glass abnormalities, reticulation, and traction bronchiectasis — and tracked how those features moved over successive exams.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The finding: disease can progress from a CT that looked normal
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Among patients whose baseline CT showed no visible interstitial lung abnormality (ILA) at all, <strong>15%</strong> went on to show progression on a later scan. That is the headline result: histologically confirmed fibrosis existed in lungs that, at the time, had nothing an imaging reader would have flagged as abnormal.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                In patients who did have a visible ILA at baseline, the trajectory split further — <strong>55%</strong> progressed on follow-up imaging, while <strong>38%</strong> remained stable. Two specific baseline features stood out as predictors of that progression: the presence of <strong>reticulation</strong> was a significant predictor of disease advancing on subsequent CT, and <strong>traction bronchiectasis</strong> at baseline also showed strong predictive potential.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The researchers' own conclusion, as quoted by Radiology Business, was direct: SRIF "may represent an under-recognized histologic marker of susceptibility to smoking-related fibrotic lung disease and warrant further investigation."
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                This builds on a decade of interstitial lung abnormality research
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The RSNA 2026 findings extend a line of research that goes back to the COPDGene study, which first put a number on how common these abnormalities are. In a 2011 <em>New England Journal of Medicine</em> analysis of 2,416 current and former smokers in the COPDGene cohort, <strong>8%</strong> (194 patients) had interstitial lung abnormalities on CT — findings associated with reduced lung volumes (<a href="https://doi.org/10.1056/NEJMoa1007285" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Washko et al., NEJM, 2011</a>).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That prevalence is exactly why the Fleischner Society published a multidisciplinary position paper in 2020 standardizing how ILAs should be defined, evaluated, and monitored when they turn up incidentally on CT scans ordered for something else, such as lung cancer screening (<a href="https://doi.org/10.1016/S2213-2600(20)30168-5" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Hatabu et al., <em>Lancet Respiratory Medicine</em>, 2020</a>). The RSNA 2026 work pushes the timeline a step earlier still: it suggests the relevant biology can predate even the ILA category itself.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Two different problems, often conflated: detecting it vs. tracking it
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-6">
                It's worth separating this research from a related but distinct body of work on monitoring <em>already-diagnosed</em> progressive pulmonary fibrosis, where quantitative CT scoring has been used to track treatment response to antifibrotic therapy at defined intervals. That's a treatment-monitoring question. The RSNA 2026 study is a pre-clinical detection question — whether a CT signature exists before a patient has a diagnosis at all.
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Dimension</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Pre-clinical SRIF signal (this study)</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">Established disease monitoring</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Population</td>
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Smokers, often pre-diagnosis, SRIF confirmed incidentally on surgical pathology</td>
                      <td className="py-3 text-[#666] font-light align-top">Patients already diagnosed with progressive pulmonary fibrosis</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Clinical question</td>
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Does a CT signature exist before the disease is clinically recognized?</td>
                      <td className="py-3 text-[#666] font-light align-top">Is antifibrotic treatment slowing a known disease?</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Key CT features</td>
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Reticulation, traction bronchiectasis, ground-glass abnormality</td>
                      <td className="py-3 text-[#666] font-light align-top">Quantitative fibrosis extent scoring over time</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Reporting challenge</td>
                      <td className="py-3 pr-4 text-[#666] font-light align-top">Describing subtle, easy-to-miss findings consistently across readers and exams</td>
                      <td className="py-3 text-[#666] font-light align-top">
                        <Link to="/blog/pulmonary-fibrosis-ct-scan-data-reports-miss/" className="text-xaid-blue-strong underline underline-offset-2">Capturing scoring data the narrative report leaves out</Link>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The real bottleneck isn't finding it — it's reporting it the same way every time
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Reticulation, ground-glass abnormality, and traction bronchiectasis aren't exotic findings. They already appear on routine chest CTs performed every day for unrelated reasons — lung cancer screening, pre-operative workups, ED visits for chest pain. The RSNA 2026 data makes a specific case: these subtle, easy-to-underplay findings carry predictive weight even when the referring question has nothing to do with interstitial lung disease.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That creates an operational problem distinct from detection. A single reticulation finding, mentioned once in a free-text impression, is easy to lose on the next scan — especially if a different radiologist reads it, uses different wording, or doesn't flag it as follow-up-worthy. As more pre-clinical CT signatures like this one get published, the limiting factor for acting on them isn't whether the finding is visible in the pixels; it's whether it's described consistently enough, exam after exam, for anyone — radiologist, referring physician, or patient — to notice the trend.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where structured AI reporting fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This is the gap AI-assisted CT reporting is built to close. A foundation model trained to recognize and consistently characterize findings like reticulation, ground-glass abnormality, and traction bronchiectasis flags them the same way on every study, regardless of who is reading or why the scan was ordered — turning an incidental, easy-to-underplay mention into a structured data point that a longitudinal record can actually track. xAID's reports are drafted this way and reviewed in-house before they go out ready-to-sign, so the structure survives contact with the next scan, not just the current one.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What did the RSNA 2026 study find about CT changes before interstitial lung disease?',
                    a: 'Researchers at Mass General Brigham retrospectively reviewed serial CT scans from 132 patients with pathologically confirmed smoking-related interstitial lung fibrosis (SRIF). Among patients whose baseline CT showed no visible interstitial lung abnormalities, 15% went on to show progression on later scans. Among patients who already had abnormalities at baseline, 55% progressed and 38% stayed stable.',
                  },
                  {
                    q: 'What CT findings predict progression toward smoking-related interstitial lung disease?',
                    a: 'The study found that reticulation present on baseline CT was a significant predictor of progression on follow-up imaging, and traction bronchiectasis at baseline also showed strong predictive potential. The researchers also tracked emphysema, interstitial thickening within emphysema, dilated air spaces in the posterior lower lobes, and ground-glass abnormalities.',
                  },
                  {
                    q: 'What is smoking-related interstitial lung fibrosis (SRIF)?',
                    a: 'SRIF is a histologic pattern of lung scarring associated with smoking, often found incidentally when pathologists examine lung tissue removed during surgery for another reason, such as lung cancer resection. The RSNA 2026 research found it can exist before it is visible as an interstitial lung abnormality on CT, suggesting it is an under-recognized marker of susceptibility to fibrotic lung disease.',
                  },
                  {
                    q: 'Why does this research matter for radiology reporting, not just detection?',
                    a: 'As more studies identify subtle, pre-clinical CT signatures that precede disease, the hard part shifts from whether a finding is visible to whether it is described the same way, by every reader, on every scan, so it can be tracked over time. Reticulation, ground-glass abnormality, and traction bronchiectasis are already visible on millions of chest CTs; the bottleneck is consistent, structured reporting of them.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/study-identifies-ct-changes-preceding-smoking-related-interstitial-lung-disease" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, reporting on research presented at RSNA's 2026 annual meeting (Chicago, Nov. 29–Dec. 3, 2026). Background: <a href="https://doi.org/10.1056/NEJMoa1007285" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Washko et al., <em>New England Journal of Medicine</em> (2011)</a>; <a href="https://doi.org/10.1016/S2213-2600(20)30168-5" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Hatabu et al., <em>Lancet Respiratory Medicine</em> (2020)</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Subtle findings, reported the same way every time"
          sub="xAID's structured CT reports capture incidental findings like reticulation and traction bronchiectasis consistently, so they're trackable on the next scan — not lost in a sentence. Try it on 5 free studies."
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
              <Link to="/blog/pulmonary-fibrosis-ct-scan-data-reports-miss/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Research &amp; Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Pulmonary Fibrosis CT Scan Data Reports Miss</div>
              </Link>
              <Link to="/blog/incidental-lung-nodule-malignancy-risk-ai/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Incidental Findings</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Incidental Lung Nodule Malignancy Risk with AI</div>
              </Link>
              <Link to="/blog/lung-cancer-screening-ct-criteria/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Lung Cancer Screening</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Lung Cancer Screening CT Criteria</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default InterstitialLungDiseaseCtFindingsSmokers;
