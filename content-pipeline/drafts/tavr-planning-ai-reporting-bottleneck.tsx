import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const TavrPlanningAiReportingBottleneck = () => {
  const post = {
    title: "Canon's AI Cuts TAVR Measurement Time 53%. The Report Still Waits",
    dateIso: '2026-12-13',
    date: 'December 13, 2026',
    category: 'Workflow & Throughput',
    readingTime: 7,
    description: "Canon's FDA-cleared TAVR Assist+ cuts CT measurement time 53% in a 20-case study. It automates landmarks, not the diagnostic report radiologists still draft.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Canon's TAVR Planning AI Speeds Scans, Not Reports | xAID</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href="https://xaid.ai/blog/tavr-planning-ai-reporting-bottleneck/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Canon's TAVR Planning AI Speeds Scans, Not Reports | xAID" />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content="https://xaid.ai/blog/tavr-planning-ai-reporting-bottleneck/" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Canon's TAVR Planning AI Speeds Scans, Not Reports | xAID" />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/tavr-planning-ai-reporting-bottleneck/" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/tavr-planning-ai-reporting-bottleneck/",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "TAVR planning, TAVR planning AI, cardiac CT reporting, Canon TAVR Assist+, acquisition AI vs reporting AI radiology"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What does Canon's AI actually automate in TAVR planning?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Canon's Vitrea CT TAVR Planning software, marketed as TAVR Assist+, uses deep learning (a U-Net segmentation model plus a spatial classification network for landmark detection) to automatically initialize the valve plane and a set of aortic root measurements from a cardiac CT angiogram: annulus size, sinus of Valsalva width, LVOT size, annulus-to-coronary heights, and aortic root angle. A clinician reviews and can edit every automatically generated measurement before it is used for valve sizing."
              }
            },
            {
              "@type": "Question",
              "name": "How much time does TAVR Assist+ save, according to Canon's data?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In a 20-case evaluation at Strasbourg University Hospital, user interaction time dropped from 182.8 seconds to 85.3 seconds for one reader (53.3%) and from 166.5 to 94.2 seconds for a second reader, comparing the AI-assisted workflow to a fully manual one. The majority of cases, 87.5%, required no manual correction to the automatically generated measurements at all."
              }
            },
            {
              "@type": "Question",
              "name": "Is Canon's TAVR planning AI FDA cleared?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. The FDA cleared Vitrea CT TAVR Planning (K260324) on May 22, 2026 as a 510(k) Class II device, substantially equivalent to Canon's earlier, non-AI Vitrea CT TAVR Planning predicate (K122578). The clearance covers automatic initialization of aortic root measurements; users retain the ability to edit or override every output before it is used clinically."
              }
            },
            {
              "@type": "Question",
              "name": "Does automating TAVR measurements solve the radiology reporting backlog?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. TAVR Assist+ speeds up one narrow step — initializing sizing measurements for the heart-team planning document — on cardiac CT angiograms that, in most workflows, still require a separate full diagnostic read covering coronary findings, the aorta, and incidental extracardiac findings. As TAVR-eligible volume and cardiac CT demand grow, the bottleneck in getting a signed diagnostic report out the door is radiologist time spent drafting that narrative report, which measurement-automation tools don't touch."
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
                Workflow &amp; Throughput
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              Canon's AI cuts TAVR measurement time 53%.<br />
              <span className="text-white/60">The diagnostic report still waits.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A newly FDA-cleared tool automates the landmark measurements that feed TAVR planning — a real, well-documented efficiency gain. But it sits upstream of the step that actually determines how fast a cardiac CT study gets out the door: drafting the diagnostic report.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '53.3%', label: 'Faster TAVR measurement time', sub: 'vs. manual workflow, Canon case study' },
            { stat: '87.5%', label: 'Needed no manual correction', sub: 'after AI-initialized measurements' },
            { stat: '100,000+', label: 'TAVR procedures a year, US', sub: 'JAMA Cardiology, 2020–23 registry' },
            { stat: '94.4%', label: 'Cite radiologist shortage', sub: 'as a cause of reporting backlogs' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What Canon actually cleared
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                In May 2026, the FDA cleared Canon Medical Informatics' <a href="https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260324.pdf" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Vitrea CT Transcatheter Aortic Valve Replacement (TAVR) Planning</a> software (K260324) — the feature Canon markets as TAVR Assist+ — as a Class II device under the medical image management and processing regulation. It's a 510(k), meaning the FDA found it substantially equivalent to Canon's own earlier, non-AI TAVR planning predicate (K122578), with one material addition: AI/ML-based automatic initialization of the measurements a cardiologist or radiologist previously had to draw by hand.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Per Canon's own <a href="https://www.mi.medical.canon/wp-content/uploads/AI-Powered-TAVR-Assist-Enhances-TAVR-Planning-Efficiency.pdf" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">technical description</a> of the device, the automation uses a U-Net segmentation model paired with a spatial classification network for landmark detection. Per the FDA clearance filing itself, the underlying deep learning models were trained on 218 cases and validated against 89 independent CT datasets from U.S. and international sites using Canon, GE, Philips, and Siemens scanners. From a contrast-enhanced cardiac CT angiogram, it automatically initializes the valve plane and a defined set of aortic root measurements — annulus size, sinus of Valsalva width, left ventricular outflow tract (LVOT) size, annulus-to-coronary heights, and aortic root angle — that a clinician can then review, edit, or accept. <a href="https://radiologybusiness.com/topics/cardiac-imaging/computed-tomography-ct/canon-uses-ai-automate-tavr-measurements-amid-growing-cardiac-ct-demand" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a> and <a href="https://cardiovascularbusiness.com/topics/clinical/structural-heart-disease/tavr/canon-tavr-structural-heart-rising-demand" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Cardiovascular Business</a> both frame the launch the same way Canon does: a response to structural heart programs under growing pressure as TAVR eligibility and cardiac CT demand both climb.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Nothing about that framing is wrong. The question worth asking is what, specifically, gets faster — and what doesn't.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The data behind the efficiency claim
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Canon's own <a href="https://www.mi.medical.canon/wp-content/uploads/AI-Powered-TAVR-Assist-Enhances-TAVR-Planning-Efficiency.pdf" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">case study</a>, conducted with cardiovascular imaging specialists at Strasbourg University Hospital in France, is a reasonably transparent, 20-case evaluation — not a marketing abstraction. Two readers with 16 and 12 years of experience timed both workflows, seven days apart, in randomized order. The result: user interaction time fell from 182.8 to 85.3 seconds for one reader (a 53.3% reduction) and from 166.5 to 94.2 seconds for the other.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The accuracy data holds up too. Of the 20 cases, <strong>87.5%</strong> required no manual correction to the AI-initialized measurements at all, and the remainder needed only a minor adjustment (under 30 seconds). In the FDA's separate 89-case validation set, agreement between the automated measurements and expert ground truth was strong across every parameter — intraclass correlation coefficients ranged from 0.86 to 0.97, consistent across scanner vendor, slice thickness, kVp, and valve calcification severity.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That's a legitimate, well-documented win for the specific task it measures: the manual work of positioning a valve plane and tracing annulus, LVOT, and sinus of Valsalva contours on a CT angiogram. It is not a claim about how fast the CT study's diagnostic report gets finished — because that isn't what the tool was built, tested, or cleared to do.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why the timing isn't a coincidence
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                TAVR volume is real growth, not a niche workflow. A <a href="https://doi.org/10.1001/jamacardio.2025.5645" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">JAMA Cardiology</a> analysis of the STS/ACC Transcatheter Valve Therapy Registry found more than 100,000 TAVR procedures performed annually in the US, with 358,943 patients treated at 827 hospitals by 7,524 operators between 2020 and 2023 alone. Between 2017 and 2023, the number of hospitals performing TAVR rose 49%, and the number of operators grew 1.5-fold. Every one of those procedures starts with a pre-procedural cardiac CT.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                More TAVR candidates means more cardiac CT angiograms. More cardiac CT angiograms means more measurement work and more diagnostic reads. Automating the measurement side, as Canon has done, is a sensible response to rising volume — but it addresses only the first of those two downstream tasks.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Two different jobs, two different bottlenecks
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                It's worth being precise about what TAVR Assist+ optimizes versus what it leaves alone, because the two get conflated easily when both are described as "AI in cardiac imaging":
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">AI layer</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">What it optimizes</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">What it leaves untouched</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Measurement automation (e.g. TAVR Assist+)', 'Time to initialize valve-plane and sizing measurements for the heart-team planning document', 'The full diagnostic narrative: coronary findings, the aorta, incidental extracardiac findings'],
                      ['Acquisition / reconstruction AI (e.g. motion-correction, iterative reconstruction)', 'Image quality and scan time at the scanner', 'Everything that happens after the images exist'],
                      ['Reporting AI (e.g. xAID)', 'Time from an acquired CT to a structured, radiologist-reviewed draft report', 'Scanner hardware or measurement tools upstream of acquisition'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        <td className="py-3 pr-4 text-[#444] font-light">{row[0]}</td>
                        <td className="py-3 pr-4 text-[#444] font-light">{row[1]}</td>
                        <td className="py-3 text-[#444] font-light">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Canon's own <a href="https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260324.pdf" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">FDA filing</a> is explicit about the boundary: the cleared indication lets a user "generate a report with relevant approach planning data and measurements for device sizing" — a sizing summary for the heart team, not a diagnostic radiology report. In most structural heart programs, the same cardiac CT angiogram still needs a separate, full diagnostic read for coronary artery disease, aortic pathology, and incidental lung or mediastinal findings — work a landmark-detection algorithm was never built to touch, and that a radiologist still has to dictate or type from scratch.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The reporting bottleneck doesn't move when acquisition gets faster
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The reason this distinction matters is that the reporting side of radiology is already under documented strain, independent of any single modality. A 2024 pilot global survey published in <em>Clinical Imaging</em>, covering radiology practices across multiple countries, found reporting backlogs — unreported examinations — present in up to <a href="https://doi.org/10.1016/j.clinimag.2023.110049" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">68% of facilities</a>. Asked why, respondents most often cited radiologist shortage (<strong>94.4%</strong>) and high radiologist workload (<strong>77.8%</strong>) as the causes — not slow image viewing or unavailable measurement tools.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                A separate decade-long <a href="https://doi.org/10.1016/j.jacr.2025.05.011" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">JACR</a> analysis of inpatient imaging at one large academic center found a similar pattern at the volume level: CT exam volume per case-mix-adjusted admission rose 19.2% over ten years, while the professional work-RVUs tied to interpreting those CTs rose 80.6% — workload growing roughly four times faster than case volume, because the exams themselves have gotten more complex to interpret and report. Faster upstream measurement tools don't reduce that gap; they can widen it, by feeding more fully-measured studies into a reporting pipeline that still runs at the same pace per report.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-8">
                Where AI CT reporting fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of this makes measurement automation the wrong investment — reducing per-case interaction time by half, with 87.5% of outputs needing no correction, is a genuine operational gain for a structural heart program's cardiology and radiology staff. It just addresses a different stage of the pipeline than the one that determines how long a referring cardiologist waits for a signed report. Closing that second gap is what AI CT reporting is built for: producing a structured draft of the full diagnostic report directly from the acquired images, with xAID's in-house radiologist reviewing every preliminary before it reaches the client's reading radiologist ready-to-sign. As cardiac CT volume keeps climbing for the same reasons TAVR demand is climbing, the acquisition side and the reporting side both need their own automation — and today, only one of them has it.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: "What does Canon's AI actually automate in TAVR planning?",
                    a: 'Canon\'s Vitrea CT TAVR Planning software, marketed as TAVR Assist+, uses deep learning (a U-Net segmentation model plus a spatial classification network for landmark detection) to automatically initialize the valve plane and a set of aortic root measurements from a cardiac CT angiogram: annulus size, sinus of Valsalva width, LVOT size, annulus-to-coronary heights, and aortic root angle. A clinician reviews and can edit every automatically generated measurement before it is used for valve sizing.',
                  },
                  {
                    q: "How much time does TAVR Assist+ save, according to Canon's data?",
                    a: 'In a 20-case evaluation at Strasbourg University Hospital, user interaction time dropped from 182.8 seconds to 85.3 seconds for one reader (53.3%) and from 166.5 to 94.2 seconds for a second reader, comparing the AI-assisted workflow to a fully manual one. The majority of cases, 87.5%, required no manual correction to the automatically generated measurements at all.',
                  },
                  {
                    q: "Is Canon's TAVR planning AI FDA cleared?",
                    a: 'Yes. The FDA cleared Vitrea CT TAVR Planning (K260324) on May 22, 2026 as a 510(k) Class II device, substantially equivalent to Canon\'s earlier, non-AI Vitrea CT TAVR Planning predicate (K122578). The clearance covers automatic initialization of aortic root measurements; users retain the ability to edit or override every output before it is used clinically.',
                  },
                  {
                    q: 'Does automating TAVR measurements solve the radiology reporting backlog?',
                    a: "No. TAVR Assist+ speeds up one narrow step — initializing sizing measurements for the heart-team planning document — on cardiac CT angiograms that, in most workflows, still require a separate full diagnostic read covering coronary findings, the aorta, and incidental extracardiac findings. As TAVR-eligible volume and cardiac CT demand grow, the bottleneck in getting a signed diagnostic report out the door is radiologist time spent drafting that narrative report, which measurement-automation tools don't touch.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/cardiac-imaging/computed-tomography-ct/canon-uses-ai-automate-tavr-measurements-amid-growing-cardiac-ct-demand" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>; <a href="https://cardiovascularbusiness.com/topics/clinical/structural-heart-disease/tavr/canon-tavr-structural-heart-rising-demand" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Cardiovascular Business</a>; Canon Medical, <a href="https://www.mi.medical.canon/wp-content/uploads/AI-Powered-TAVR-Assist-Enhances-TAVR-Planning-Efficiency.pdf" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">"AI-Powered TAVR Assist+ Enhances TAVR Planning Efficiency"</a> case study; FDA 510(k) clearance <a href="https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260324.pdf" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">K260324</a>; <a href="https://doi.org/10.1001/jamacardio.2025.5645" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">JAMA Cardiology</a> (2026); Omofoye et al., <em>Clinical Imaging</em> (2024), <a href="https://doi.org/10.1016/j.clinimag.2023.110049" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi:10.1016/j.clinimag.2023.110049</a>; <a href="https://doi.org/10.1016/j.jacr.2025.05.011" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">JACR</a> (2025). Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Acquisition is getting faster. Is your reporting?"
          sub="xAID drafts the structured CT report directly from the images — radiologist-reviewed, delivered ready for your reading radiologist to sign. Try it on 5 free studies."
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
              <Link to="/blog/radiology-viewer-software-reporting-bottleneck/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Strategy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">PACS Viewer Spend Won't Fix the Reporting Bottleneck</div>
              </Link>
              <Link to="/blog/mri-motion-artifact-operational-cost/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Workflow &amp; Throughput</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">MRI Motion Artifact Repeats Cost About $115K a Scanner, a Year</div>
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

export default TavrPlanningAiReportingBottleneck;
