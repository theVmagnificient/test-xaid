import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const CtScanAlternativeBodyShapeScreening = () => {
  const post = {
    title: "A New 'CT Scan Alternative' Could Mean More CTs, Not Fewer",
    dateIso: '2026-11-30',
    date: 'November 30, 2026',
    category: 'CT Utilization',
    readingTime: 7,
    description: "A body-shape AI model unveiled at RSNA 2026 is being framed as a cheap substitute for CT in population screening. The researchers' own goal statement says otherwise: it's built to find people who'd never get a CT — and send the flagged ones to one.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>A 'CT Scan Alternative' That Sends More to CT | xAID</title>
        <meta name="description" content="A new body-shape AI model from RSNA 2026 is pitched as a CT scan alternative for screening. Its real effect: a wider referral funnel into confirmatory CT." />
        <link rel="canonical" href="https://xaid.ai/blog/ct-scan-alternative-body-shape-screening/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="A 'CT Scan Alternative' That Sends More to CT | xAID" />
        <meta property="og:description" content="A new body-shape AI model from RSNA 2026 is pitched as a CT scan alternative for screening. Its real effect: a wider referral funnel into confirmatory CT." />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="A 'CT Scan Alternative' That Sends More to CT | xAID" />
        <meta name="twitter:description" content="A new body-shape AI model from RSNA 2026 is pitched as a CT scan alternative for screening. Its real effect: a wider referral funnel into confirmatory CT." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/ct-scan-alternative-body-shape-screening" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/ct-scan-alternative-body-shape-screening",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "ct scan alternative, body shape AI screening, CT utilization, AI triage radiology, CT reporting capacity"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Is the body-shape AI model a real CT scan alternative?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not as a replacement for diagnostic CT. Researchers presenting the model at RSNA 2026 describe it as a cheaper, radiation-free screening layer for populations that would otherwise never get a CT, not a substitute for a confirmatory diagnostic scan. Its own developers say the goal is to flag risk early and route people toward further workup, including CT, when warranted."
              }
            },
            {
              "@type": "Question",
              "name": "How accurate is the body-shape AI model compared to CT?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In the RSNA 2026 study, the model's accuracy (AUROC) for predicting disease outcomes from body shape alone ranged from 0.951 for visceral obesity down to 0.685 for chronic liver disease, with strong performance also reported for mortality risk, heart failure, kidney disease and hypertension. Accuracy dropped on external validation data, and the researchers explicitly said the approach cannot yet replace CT imaging."
              }
            },
            {
              "@type": "Question",
              "name": "Does cheaper AI screening reduce the number of CT scans performed?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not necessarily. A cheap, radiation-free pre-CT triage layer widens the population being screened in the first place. Patients flagged as higher-risk by a screening tool are typically referred onward for confirmatory diagnostic imaging, including CT, which can increase — not decrease — the volume of studies reaching radiology reporting desks."
              }
            },
            {
              "@type": "Question",
              "name": "Where does AI-assisted CT reporting fit in this picture?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "If upstream screening tools like this one succeed at their stated goal of reaching people who'd never otherwise get scanned, the bottleneck shifts downstream to reporting capacity for the resulting CT referrals. AI-assisted CT reporting — a structured draft reviewed by a radiologist before a client's reading radiologist signs the final — is built to absorb exactly that kind of referral surge without stretching turnaround times."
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
                CT Utilization
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              A new "CT scan alternative" could mean<br />
              <span className="text-white/60">more CTs, not fewer</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A body-shape AI model unveiled at RSNA 2026 is being covered as a cheaper substitute for CT scanning. Read the researchers' own stated goal, though, and it's a triage layer designed to find people who'd never get a CT — then point the flagged ones toward one.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '0.951', label: 'AUROC for visceral obesity', sub: 'body shape alone' },
            { stat: '23,479', label: 'Training CT scans', sub: '18,701 patients' },
            { stat: '24,913', label: 'Independent validation scans', sub: 'Stanford Merlin dataset' },
            { stat: '0', label: 'Age or sex inputs used', sub: 'shape data only' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the study actually did
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Research presented at the RSNA 2026 annual meeting, led by Ayis T. Pyrros, M.D., section chief of neuroradiology at Duly Health and Care, used the <a href="https://radiologybusiness.com/topics/artificial-intelligence/ai-model-predicts-disease-risk-using-only-patients-body-shape" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">OSCAR (Opportunistic Screening Consortium in Abdominal Radiology)</a> pipeline at the University of Wisconsin to turn abdominal CT scans into volumetric tissue segmentations, then extracted each patient's external body surface as a 3D "shrink-wrap" mesh. A multi-task neural network measured 165 geometric features from that mesh to predict 10 CT-derived biomarkers — fat, muscle, bone, liver and vascular calcification — and the probability of 13 disease outcomes spanning cardiometabolic, renal, hepatic, skeletal and mortality risk. Notably, the model was not given the patient's age or sex.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The model was trained on <strong>23,479</strong> abdominal CT scans from <strong>18,701</strong> patients and validated on <strong>24,913</strong> independent scans from Stanford's Merlin Abdominal CT dataset. Reported accuracy (AUROC) using body shape alone ranged from <strong>0.951</strong> for visceral obesity — the strongest result — down to <strong>0.685</strong> for chronic liver disease. The model also performed well for mortality risk, heart failure, kidney disease and hypertension, more modestly for type 2 diabetes, and weakest for bone density and arterial calcification, conditions the researchers noted are driven more by aging than by external body shape. Correlation with CT-measured fat compartments weakened on the external validation set compared with the development cohort, a normal pattern for a model that hasn't yet gone through peer review.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The team also built a smartphone prototype that captures a 3D abdominal scan with a phone's depth sensor in a fraction of a second — radiation-free, and not FDA-cleared or clinically available. As lead study author Dr. Pyrros put it, "Our approach gets close to CT-level body composition information from body shape alone without CT or MRI." Their stated next step is a head-to-head comparison of smartphone body scans against CT measurements in the same patients.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                "A CT scan alternative" is the wrong headline
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Coverage of the study has framed it as a cheaper stand-in for CT scanning. That's not quite what the researchers said. Dr. Pyrros described the goal as being "to bring this kind of screening to people who would never otherwise get a CT scan" — language about expanding who gets screened in the first place, not about replacing the confirmatory scan a flagged patient needs next. The accuracy gap between the development and external validation cohorts, and the researchers' own framing that the approach "cannot yet replace CT imaging," reinforces that this is a pre-CT triage layer, not a diagnostic substitute.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That distinction matters for anyone modeling CT volume. A triage tool that is cheap, radiation-free and deployable on a phone doesn't remove demand for diagnostic CT — it adds a new on-ramp to it. Every patient flagged for elevated heart failure, kidney disease or hypertension risk by a population screening pass is a candidate for the confirmatory imaging that actually stages disease, much of which is CT. The cheaper the screening layer, the larger the population it can reach, and the larger the pool of people funneled toward confirmatory studies.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A demand-side story, not an order-side one
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                It's worth separating this from the familiar conversation about CT overuse. <Link to="/blog/overutilization-of-medical-imaging/" className="text-xaid-blue-strong underline underline-offset-2">Overutilization</Link> and <Link to="/blog/stat-ct-overuse-appropriate-use-criteria/" className="text-xaid-blue-strong underline underline-offset-2">appropriate-use-criteria</Link> coverage is about order-side behavior: clinicians ordering CTs that guidelines say weren't indicated for the patient in front of them. A body-shape screening tool is a different layer entirely — it sits upstream of any ordering decision, surfacing risk in people who were never in an exam room to begin with. If it works as intended, it doesn't change how often an individual clinician over-orders; it changes how many people enter the funnel at all.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                A wider upstream funnel and tighter order-side discipline aren't contradictory — they can both be true, and both push more borderline, population-screened studies toward the same reporting desks at the same time.
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">What it measures</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">Body-shape AI screening</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3">Confirmatory CT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Input', '3D surface shape from a photo or depth sensor', 'Cross-sectional imaging of internal anatomy'],
                      ['Radiation', 'None', 'Ionizing radiation dose'],
                      ['Cost / access', 'Low; deployable on a smartphone', 'Equipment, staffing and scheduling required'],
                      ['Best-performing output', 'Visceral obesity (AUROC 0.951)', 'Direct volumetric measurement of all tissue types'],
                      ['Role per researchers', 'Population risk screen, not diagnostic', 'Confirmatory / diagnostic imaging'],
                      ['Downstream effect', 'Flags more people for workup', 'Report must be read and signed'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        {row.map((cell, i) => (
                          <td key={i} className={`text-[15px] leading-[1.6] font-light py-3 ${i === 0 ? 'text-[#0D0D0D] pr-4 font-normal' : 'text-[#666] pr-4'}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where AI-assisted CT reporting fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Cheap triage-and-refer tools like this one are, by design, meant to widen who gets screened — the researchers said as much. If that succeeds, the pressure doesn't disappear; it moves to whoever has to read the resulting CTs, many of them borderline findings in previously unscreened patients. That's capacity pressure at the reporting desk, not the ordering desk, and it's a different problem from appropriate-use discipline. <Link to="/blog/radiologist-shortage-2026-ai-ct-reporting/" className="text-xaid-blue-strong underline underline-offset-2">Radiologist capacity</Link> was already the constraint before an upstream screening layer existed to send it more work. AI-assisted CT reporting is built for exactly this: a structured report draft on every study, xAID's in-house radiologist reviewing each preliminary, and the client's reading radiologist signing the ready-to-sign final — so a referral surge from upstream screening adds volume without adding to the backlog.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Is the body-shape AI model a real CT scan alternative?',
                    a: "Not as a replacement for diagnostic CT. Researchers presenting the model at RSNA 2026 describe it as a cheaper, radiation-free screening layer for populations that would otherwise never get a CT, not a substitute for a confirmatory diagnostic scan. Its own developers say the goal is to flag risk early and route people toward further workup, including CT, when warranted.",
                  },
                  {
                    q: 'How accurate is the body-shape AI model compared to CT?',
                    a: "In the RSNA 2026 study, the model's accuracy (AUROC) for predicting disease outcomes from body shape alone ranged from 0.951 for visceral obesity down to 0.685 for chronic liver disease, with strong performance also reported for mortality risk, heart failure, kidney disease and hypertension. Accuracy dropped on external validation data, and the researchers explicitly said the approach cannot yet replace CT imaging.",
                  },
                  {
                    q: 'Does cheaper AI screening reduce the number of CT scans performed?',
                    a: 'Not necessarily. A cheap, radiation-free pre-CT triage layer widens the population being screened in the first place. Patients flagged as higher-risk by a screening tool are typically referred onward for confirmatory diagnostic imaging, including CT, which can increase — not decrease — the volume of studies reaching radiology reporting desks.',
                  },
                  {
                    q: 'Where does AI-assisted CT reporting fit in this picture?',
                    a: "If upstream screening tools like this one succeed at their stated goal of reaching people who'd never otherwise get scanned, the bottleneck shifts downstream to reporting capacity for the resulting CT referrals. AI-assisted CT reporting — a structured draft reviewed by a radiologist before a client's reading radiologist signs the final — is built to absorb exactly that kind of referral surge without stretching turnaround times.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: research presented at the RSNA 2026 annual meeting (Ayis T. Pyrros, M.D., Duly Health and Care, et al.; not yet peer-reviewed), per the RSNA press release distributed via <a href="https://www.prnewswire.com/news-releases/using-only-body-shape-ai-model-predicts-disease-risk-302950871.html" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">PR Newswire</a>, with additional coverage from <a href="https://radiologybusiness.com/topics/artificial-intelligence/ai-model-predicts-disease-risk-using-only-patients-body-shape" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. AUROC and cohort figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="More referrals upstream means more reports downstream."
          sub="AI-assisted CT reporting is built to absorb a volume surge without stretching turnaround. Try it on 5 free studies and see the radiologist-reviewed, ready-to-sign reports."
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
              <Link to="/blog/stat-ct-overuse-appropriate-use-criteria/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">CT Utilization</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">STAT CT Overuse and Appropriate Use Criteria</div>
              </Link>
              <Link to="/blog/overutilization-of-medical-imaging/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Imaging Volume</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Fewer Imaging Gatekeepers, More Scans: The Capacity Squeeze</div>
              </Link>
              <Link to="/blog/radiologist-shortage-2026-ai-ct-reporting/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Workforce</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Radiologist Shortage 2026: What AI CT Reporting Changes</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CtScanAlternativeBodyShapeScreening;
