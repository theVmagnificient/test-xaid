import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const CtScanForVisceralFatCkmSyndrome = () => {
  const post = {
    title: 'CT Fat Quality: A New Opportunistic CKM Biomarker',
    dateIso: '2026-12-03',
    date: 'December 3, 2026',
    category: 'Clinical Evidence',
    readingTime: 7,
    description: "A 23,020-patient RSNA 2026 study shows CT fat density, not volume, tracks CKM syndrome stage — a biomarker every routine abdominal CT already contains.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>CT Fat Quality: A New Opportunistic CKM Biomarker | xAID</title>
        <meta name="description" content="A 23,020-patient RSNA 2026 study shows CT fat density, not volume, tracks CKM syndrome stage — a biomarker every routine abdominal CT already contains." />
        <link rel="canonical" href="https://xaid.ai/blog/ct-scan-for-visceral-fat-ckm-syndrome/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="CT Fat Quality: A New Opportunistic CKM Biomarker | xAID" />
        <meta property="og:description" content="A 23,020-patient RSNA 2026 study shows CT fat density, not volume, tracks CKM syndrome stage — a biomarker every routine abdominal CT already contains." />
        <meta property="og:url" content="https://xaid.ai/blog/ct-scan-for-visceral-fat-ckm-syndrome" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="CT Fat Quality: A New Opportunistic CKM Biomarker | xAID" />
        <meta name="twitter:description" content="A 23,020-patient RSNA 2026 study shows CT fat density, not volume, tracks CKM syndrome stage — a biomarker every routine abdominal CT already contains." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/ct-scan-for-visceral-fat-ckm-syndrome" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/ct-scan-for-visceral-fat-ckm-syndrome",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "ct scan for visceral fat, CKM syndrome, cardiovascular-kidney-metabolic syndrome, fat quality CT, opportunistic CT screening, visceral fat density"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is cardiovascular-kidney-metabolic (CKM) syndrome?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "CKM syndrome is a disease framework the American Heart Association introduced in a 2023 presidential advisory to describe how obesity, metabolic risk factors, chronic kidney disease, and cardiovascular disease interact and compound one another rather than acting as separate problems. It has five stages, 0 through 4, from no risk factors (stage 0) to symptomatic cardiovascular disease (stage 4). A 2024 JAMA analysis of NHANES data found almost 90% of US adults meet criteria for stage 1 or higher, and about 15% meet criteria for an advanced stage (3 or 4)."
              }
            },
            {
              "@type": "Question",
              "name": "Can a CT scan measure visceral fat quality, not just how much fat a person has?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. In addition to measuring the volume of visceral and subcutaneous fat, deep learning models can measure fat density (attenuation) on an existing contrast-enhanced abdominal CT, which reflects whether fat tissue looks metabolically normal or has shifted toward a denser, more inflamed, less healthy composition. A 2026 Stanford study used the open-source Comp2Comp tool to extract both volume and density automatically from CT scans that had already been performed for unrelated reasons."
              }
            },
            {
              "@type": "Question",
              "name": "What did the Stanford RSNA 2026 study find about fat density and CKM syndrome?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In a study of 23,020 adults (mean age 55) presented at RSNA's 2026 annual meeting, fat volume was higher in early CKM stages (obesity, prediabetes) and lower in advanced stages (end-stage renal disease, congestive heart failure), but fat density worsened progressively — meaning the fat that remained looked less healthy. At stage 4, denser (lower-quality) fat was associated with roughly double the odds of end-stage renal disease (odds ratios of 1.93 for visceral and 2.07 for subcutaneous fat density) and with higher odds of congestive heart failure (1.37 visceral, 1.51 subcutaneous)."
              }
            },
            {
              "@type": "Question",
              "name": "Does this mean every CT scan can screen for CKM risk?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not as a diagnostic test on its own — the study was cross-sectional, meaning it shows fat quality biomarkers are associated with existing CKM-related conditions, not that they predict who will develop them in the future. But because the underlying signal is already present in the pixel data of contrast-enhanced abdominal CTs performed for unrelated reasons (kidney stones, abdominal pain, cancer follow-up), the practical bottleneck is reporting capacity to extract and document it — not acquiring additional scans."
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
                Clinical Evidence
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              A CT scan for visceral fat already exists.<br />
              <span className="text-white/60">CKM syndrome gives its quality a clinical use.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A Stanford study of more than 23,000 patients, presented at RSNA's 2026 annual meeting, found that fat <em>density</em> on routine abdominal CT tracks the stages of cardiovascular-kidney-metabolic syndrome — the newer AHA disease construct that now applies to roughly 9 in 10 US adults. The scan was already done. The signal was already there.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '23,020', label: 'Adults analyzed on CT', sub: 'Stanford, RSNA 2026' },
            { stat: '~90%', label: 'US adults meet CKM stage 1+', sub: 'JAMA, 2024 NHANES analysis' },
            { stat: '~2x', label: 'Higher odds of kidney failure', sub: 'with denser fat at stage 4' },
            { stat: 'Seconds', label: 'To extract fat quality from a CT', sub: 'no extra scan or radiation' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A disease construct that's newer than the scans measuring it
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Cardiovascular-kidney-metabolic (CKM) syndrome isn't a familiar term to most patients, but it is the American Heart Association's current framework for how obesity, metabolic dysfunction, chronic kidney disease, and cardiovascular disease actually behave in the body — not as separate diagnoses, but as one progressive, interacting condition. The AHA introduced the construct in an <a href="https://doi.org/10.1161/CIR.0000000000001184" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">October 2023 presidential advisory</a>, with five stages: stage 0 (no risk factors), stage 1 (excess or dysfunctional adiposity), stage 2 (metabolic risk factors or chronic kidney disease), stage 3 (subclinical cardiovascular disease), and stage 4 (clinical cardiovascular disease, including heart failure).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The scale of it is why this matters beyond cardiology. A <a href="https://doi.org/10.1001/jama.2024.6892" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">2024 JAMA analysis</a> of NHANES data (2011–2020) found almost <strong>90%</strong> of US adults meet criteria for CKM stage 1 or higher, and about <strong>15%</strong> meet criteria for an advanced stage (3 or 4) — neither figure improved over the decade studied. CKM syndrome, in other words, is not a rare finding to screen for. It's close to the default state of the adult population, which is exactly why a biomarker that's already sitting in routine imaging is worth structuring into a report rather than discarding.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the Stanford study actually measured
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                At RSNA's 2026 annual meeting, a Stanford Artificial Intelligence in Medicine &amp; Imaging (AIMI) team led by PhD candidate Ates Fettahoglu presented <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/ct-derived-fat-quality-biomarkers-linked-cardiovascular-kidney-metabolic-syndrome" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">a study of 23,020 adults</a> (mean age 55) who had already undergone contrast-enhanced abdominal CT for unrelated clinical reasons. Using the open-source <a href="https://arxiv.org/abs/2302.06568" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Comp2Comp</a> deep learning pipeline, the team automatically measured both the <em>volume</em> and the <em>density</em> of visceral fat (around the organs) and subcutaneous fat (beneath the skin) on each scan, then compared those measures, adjusted for age and sex, against patients' CKM-related diagnoses.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The volume findings were unsurprising on their own: patients with earlier-stage conditions like obesity and prediabetes tended to carry more abdominal fat, while those with advanced conditions — end-stage renal disease, congestive heart failure — generally carried less. Taken alone, that would read as fat loss being protective, which contradicts everything known about CKM risk.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Density resolved the contradiction. As <a href="https://www.prnewswire.com/news-releases/ai-tool-measures-fat-on-ct-to-spot-common-deadly-disorder-302950951.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Fettahoglu put it</a>, "the amount of fat says one thing, its appearance says another, and the gap between them widens as the disease advances." Fat density worsened — shifting toward a less healthy, more "watery, inflamed" composition — across progressively sicker patients, even as the total volume shrank. At stage 4, the pattern reached its sharpest: patients with denser, lower-quality fat had roughly double the odds of end-stage renal disease (odds ratios of 1.93 for visceral fat density and 2.07 for subcutaneous fat density) and meaningfully higher odds of congestive heart failure (1.37 visceral, 1.51 subcutaneous), according to coverage of the findings in <a href="https://www.auntminnie.com/home/article/16579626/rsna-ct-fat-biomarkers-stratify-risk-of-deadly-ckm-syndrome" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">AuntMinnie</a>. The study is cross-sectional — it shows association with existing conditions, not prediction of future ones — but the direction of the signal is consistent across stages.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Volume vs. quality: what each metric actually tells you
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[13px] font-medium text-[#0D0D0D]">CT fat metric</th>
                      <th className="py-3 pr-4 text-[13px] font-medium text-[#0D0D0D]">Early CKM stages (obesity, prediabetes)</th>
                      <th className="py-3 text-[13px] font-medium text-[#0D0D0D]">Stage 4 (ESRD, heart failure)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Visceral fat volume', 'Tends to be higher', 'Tends to be lower'],
                      ['Subcutaneous fat volume', 'Tends to be higher', 'Tends to be lower'],
                      ['Visceral fat density (quality)', 'Begins to decline', 'Markedly worse; OR 1.93 for ESRD'],
                      ['Subcutaneous fat density (quality)', 'Begins to decline', 'Markedly worse; OR 2.07 for ESRD'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        <td className="py-3 pr-4 text-[14px] text-[#444] font-light">{row[0]}</td>
                        <td className="py-3 pr-4 text-[14px] text-[#444] font-light">{row[1]}</td>
                        <td className="py-3 text-[14px] text-[#444] font-light">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Fat volume alone can mislead in sicker patients — someone with heart failure who appears to be losing fat is not, by that measure, getting healthier. Density is what distinguishes genuine metabolic improvement from the wasting that accompanies advanced disease, which is the clinical argument for capturing both metrics rather than the volume-only measurements (visceral fat area, waist circumference proxies) that most opportunistic CT tools already report.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The study also quantified baseline sex differences worth noting for anyone reading these numbers at the individual level: men carried roughly <strong>50% more visceral fat</strong> than women on average, while women carried close to <strong>50% more subcutaneous fat</strong> than men, and visceral fat volume more than doubled from patients' 20s through their 70s in both sexes, per the <a href="https://www.prnewswire.com/news-releases/ai-tool-measures-fat-on-ct-to-spot-common-deadly-disorder-302950951.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">research team's release</a>.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The fifth entry on a growing shelf — and the actual bottleneck
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Fat quality joins a list of clinically meaningful signals that opportunistic CT analysis has surfaced in imaging patients already had: <Link to="/blog/coronary-ct-angiography-ai-incidental-finding/" className="text-xaid-blue-strong underline underline-offset-2">coronary inflammation on a cardiac CT</Link> ordered for something else, <Link to="/blog/pancreatic-cancer-on-ct-scan/" className="text-xaid-blue-strong underline underline-offset-2">body-composition changes years before a pancreatic cancer diagnosis</Link>, and <Link to="/blog/chest-ct-vertebral-bone-density-brain-aging/" className="text-xaid-blue-strong underline underline-offset-2">vertebral bone density on a routine chest CT</Link> tracking with cognitive decline. Fat quality is a genuinely new addition to that list, not a repeat of the volume-only visceral-fat metrics some opportunistic tools already output — it's a new disease construct (CKM syndrome didn't exist as a named framework until 2023) paired with a metric (density, not area) that most reporting pipelines don't currently extract.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                What all of these findings share is where the bottleneck sits. As Fettahoglu <a href="https://www.prnewswire.com/news-releases/ai-tool-measures-fat-on-ct-to-spot-common-deadly-disorder-302950951.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">noted</a>, "tens of millions of these [contrast-enhanced abdominal CTs] are performed every year in the U.S." — for kidney stones, abdominal pain, cancer follow-up, and dozens of other indications that have nothing to do with CKM syndrome. The pixel data for visceral and subcutaneous fat volume and density is already captured on every one of those scans. Acquisition isn't the constraint. The constraint is whether a radiologist's report — read under time pressure, scoped to the question that was asked — has the capacity to measure, document, and flag a biomarker nobody ordered the scan to find.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-8">
                Where AI-structured reporting fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This is the case for AI-structured CT reporting that goes beyond the indication on the order form: a system that automatically segments and quantifies visceral and subcutaneous fat — volume and density — on every eligible abdominal or chest CT, surfaces it as a discrete, trackable data point in the draft report, and leaves the clinical interpretation to the radiologist. The researchers themselves describe exactly this future: using open-source tools like Comp2Comp to mine CKM risk information out of the millions of existing CT scans sitting in PACS archives. That's the model xAID's AI-generated reports are built on — a comprehensive structured draft that an in-house radiologist reviews before it goes out ready-to-sign, so a new biomarker like fat quality can be extracted at scale without adding a radiologist's reading time per study.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is cardiovascular-kidney-metabolic (CKM) syndrome?',
                    a: 'CKM syndrome is a disease framework the American Heart Association introduced in a 2023 presidential advisory to describe how obesity, metabolic risk factors, chronic kidney disease, and cardiovascular disease interact and compound one another rather than acting as separate problems. It has five stages, 0 through 4, from no risk factors (stage 0) to symptomatic cardiovascular disease (stage 4). A 2024 JAMA analysis of NHANES data found almost 90% of US adults meet criteria for stage 1 or higher, and about 15% meet criteria for an advanced stage (3 or 4).',
                  },
                  {
                    q: 'Can a CT scan measure visceral fat quality, not just how much fat a person has?',
                    a: 'Yes. In addition to measuring the volume of visceral and subcutaneous fat, deep learning models can measure fat density (attenuation) on an existing contrast-enhanced abdominal CT, which reflects whether fat tissue looks metabolically normal or has shifted toward a denser, more inflamed, less healthy composition. A 2026 Stanford study used the open-source Comp2Comp tool to extract both volume and density automatically from CT scans that had already been performed for unrelated reasons.',
                  },
                  {
                    q: 'What did the Stanford RSNA 2026 study find about fat density and CKM syndrome?',
                    a: 'In a study of 23,020 adults (mean age 55) presented at RSNA\'s 2026 annual meeting, fat volume was higher in early CKM stages (obesity, prediabetes) and lower in advanced stages (end-stage renal disease, congestive heart failure), but fat density worsened progressively — meaning the fat that remained looked less healthy. At stage 4, denser (lower-quality) fat was associated with roughly double the odds of end-stage renal disease (odds ratios of 1.93 for visceral and 2.07 for subcutaneous fat density) and with higher odds of congestive heart failure (1.37 visceral, 1.51 subcutaneous).',
                  },
                  {
                    q: 'Does this mean every CT scan can screen for CKM risk?',
                    a: 'Not as a diagnostic test on its own — the study was cross-sectional, meaning it shows fat quality biomarkers are associated with existing CKM-related conditions, not that they predict who will develop them in the future. But because the underlying signal is already present in the pixel data of contrast-enhanced abdominal CTs performed for unrelated reasons (kidney stones, abdominal pain, cancer follow-up), the practical bottleneck is reporting capacity to extract and document it — not acquiring additional scans.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/ct-derived-fat-quality-biomarkers-linked-cardiovascular-kidney-metabolic-syndrome" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, "CT-derived fat quality biomarkers linked to cardiovascular-kidney-metabolic syndrome" (2026); study details and quotes via <a href="https://www.prnewswire.com/news-releases/ai-tool-measures-fat-on-ct-to-spot-common-deadly-disorder-302950951.html" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">PR Newswire/RSNA</a> and <a href="https://www.auntminnie.com/home/article/16579626/rsna-ct-fat-biomarkers-stratify-risk-of-deadly-ckm-syndrome" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">AuntMinnie</a>; findings presented at RSNA's 2026 annual meeting (abstract, not yet peer-reviewed), supported by the RSNA Research &amp; Education Foundation and the National Institutes of Health. CKM syndrome framework: Ndumele et al., <a href="https://doi.org/10.1161/CIR.0000000000001184" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Circulation</a> (2023). Prevalence figures: Aggarwal et al., <a href="https://doi.org/10.1001/jama.2024.6892" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">JAMA</a> (2024). Comp2Comp tool: Desai et al., <a href="https://arxiv.org/abs/2302.06568" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">arXiv</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Every structured measurement, every scan, every time"
          sub="xAID's AI-generated reports extract the quantitative detail a routine read can miss — reviewed in-house, delivered ready-to-sign. Try it on 5 free studies."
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
              <Link to="/blog/coronary-ct-angiography-ai-incidental-finding/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Coronary CT Angiography AI Just Found a Problem Nobody Ordered the Scan to Find</div>
              </Link>
              <Link to="/blog/pancreatic-cancer-on-ct-scan/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Pancreatic Cancer on CT Scan: The Signal Most Patients Fall Outside Screening For</div>
              </Link>
              <Link to="/blog/chest-ct-vertebral-bone-density-brain-aging/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Chest CT Bone Density Predicts Brain Aging</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CtScanForVisceralFatCkmSyndrome;
