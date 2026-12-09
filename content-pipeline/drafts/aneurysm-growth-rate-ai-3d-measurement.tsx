import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const AneurysmGrowthRateAi3dMeasurement = () => {
  const post = {
    title: 'AI 3D Volumetry Catches Aneurysm Growth That Diameter Measurement Misses',
    dateIso: '2026-12-09',
    date: 'December 9, 2026',
    category: 'Clinical Evidence',
    readingTime: 7,
    description: "A 3,508-patient study presented to the Southern Surgical Association found AI-based 3D aortic volumetry identified 66.5% more expanding aneurysm sacs than diameter alone, and flagged growth 15 months earlier in a representative case. Here's what the data shows, and what it means for structured reporting.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>AI 3D Volumetry Catches Aneurysm Growth 2D Misses | xAID</title>
        <meta name="description" content="A 3,508-patient study found AI 3D volumetry tracks aneurysm growth rate more accurately than diameter measurement, catching 66.5% more expanding cases." />
        <link rel="canonical" href="https://xaid.ai/blog/aneurysm-growth-rate-ai-3d-measurement/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="AI 3D Volumetry Catches Aneurysm Growth 2D Misses | xAID" />
        <meta property="og:description" content="A 3,508-patient study found AI 3D volumetry tracks aneurysm growth rate more accurately than diameter measurement, catching 66.5% more expanding cases." />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI 3D Volumetry Catches Aneurysm Growth 2D Misses | xAID" />
        <meta name="twitter:description" content="A 3,508-patient study found AI 3D volumetry tracks aneurysm growth rate more accurately than diameter measurement, catching 66.5% more expanding cases." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/aneurysm-growth-rate-ai-3d-measurement" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/aneurysm-growth-rate-ai-3d-measurement",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "aneurysm growth rate, AI 3D aortic volumetry, aneurysm surveillance CT, structured reporting aortic measurement, EVAR sac expansion AI"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did the Southern Surgical Association study find about AI aneurysm measurement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Researchers from Sutter's California Pacific Medical Center analyzed 13,523 post-EVAR CT scans from 3,508 patients and found that AI-based 3D aortic volumetry predicted later clinically significant sac expansion more accurately than conventional 2D diameter measurement (ROC AUC 0.868 vs. 0.805, p = 0.003), identifying 333 expanding aneurysm sacs compared with 200 found by diameter alone — 66.5% more. The work was presented at the Southern Surgical Association's 138th Annual Session on December 7, 2026."
              }
            },
            {
              "@type": "Question",
              "name": "How much more aneurysm growth did 3D AI volumetry detect than diameter measurement?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "3D volumetry identified 66.5% more expanding aneurysm sacs than 2D diameter measurement (333 vs. 200 cases) and was substantially more sensitive (82.0% vs. 62.5%). In one representative case, 3D volume flagged progressive expansion 15 months before the diameter measurement crossed the standard alert threshold."
              }
            },
            {
              "@type": "Question",
              "name": "Why does diameter-based aneurysm surveillance miss growth that 3D volume catches?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "An aneurysm sac is an irregular three-dimensional structure, but standard surveillance has long relied on a single maximum-diameter measurement taken along one axis. That single number is also subject to manual measurement variability of roughly 4-5 millimeters between readers, and it can stay flat even as the sac's volume is changing asymmetrically. Because 20-25% of post-EVAR patients develop late sac pressurization or enlargement, a measurement that is slower to flag that change delays follow-up."
              }
            },
            {
              "@type": "Question",
              "name": "Does AI volumetry replace radiologist or physician review of aneurysm scans?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. In the study, a vascular surgeon visually confirmed each AI-generated 3D reconstruction, and the researchers describe the tool as a more precise, reproducible measurement — not an autonomous diagnosis. The same principle applies across CT reporting generally: more precise AI-derived measurements still need a clinician to interpret their significance, and a radiologist to review the findings before the report is ready to sign."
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
              AI 3D volumetry catches aneurysm growth<br />
              <span className="text-white/60">that diameter measurement misses</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A 3,508-patient study presented to the Southern Surgical Association found that measuring an aneurysm's true volume, not just its widest diameter, caught 66.5% more cases of expansion — and caught them earlier. It's a case study in how AI changes the measurement itself, not just who makes it.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '66.5%', label: 'More expanding sacs found', sub: '333 vs 200, by diameter' },
            { stat: '0.868', label: '3D volume AUC', sub: 'vs 0.805 for diameter' },
            { stat: '15 months', label: 'Earlier growth flagged', sub: 'in a representative case' },
            { stat: '13,523', label: 'Post-EVAR CT scans analyzed', sub: '3,508 patients' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the study measured
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Surveillance after endovascular aneurysm repair (EVAR) has always come down to a ruler: track the aneurysm sac's maximum diameter on follow-up CT, and flag growth once it crosses a threshold. A study led by Hernan Bazan, MD, of Sutter's California Pacific Medical Center (CPMC) and the Sutter Health Research Institute, presented at the <a href="https://radiologybusiness.com/topics/artificial-intelligence/ai-based-3d-measurements-significantly-increase-detection-aneurysm-growth" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Southern Surgical Association's</a> 138th Annual Session on December 7, 2026, tested whether that single-axis measurement is still the right tool.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The team ran an AI model that automatically segments the outer aortic wall and calculates true 3D volume across <strong>13,523 post-EVAR CT scans from 3,508 patients</strong>, with 1,044 of those patients tracked serially for a median of 29.1 months, up to 9.1 years — a dataset the researchers describe as more than 20 times larger than prior AI aortic volumetry studies. The model returned a color-coded 3D reconstruction to the hospital's PACS in under three minutes, with a 98.4% automated quality-assurance pass rate, and a vascular surgeon visually confirmed each reconstruction.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                "An aneurysm is a three-dimensional structure, yet for decades we have monitored it with a single two-dimensional ruler," Dr. Bazan said, as <a href="https://www.news-medical.net/news/20261208/3D-AI-imaging-outperforms-traditional-scans-in-tracking-aortic-aneurysms.aspx" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reported by News-Medical</a>.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The numbers: 3D volume vs. 2D diameter
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                At nine months after repair, early 3D volume outperformed 2D centerline diameter at predicting later clinically significant sac expansion — in effect, a more accurate read on aneurysm growth rate than diameter tracking alone has provided:
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-left text-[14px] border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Metric</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">2D diameter</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">3D volume</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#444] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">ROC AUC</td>
                      <td className="py-3 pr-4">0.805</td>
                      <td className="py-3">0.868 (p = 0.003)</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Sensitivity</td>
                      <td className="py-3 pr-4">62.5%</td>
                      <td className="py-3">82.0%</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Positive predictive value</td>
                      <td className="py-3 pr-4">48.1%</td>
                      <td className="py-3">64.4%</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Expanding sacs identified</td>
                      <td className="py-3 pr-4">200</td>
                      <td className="py-3">333</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                3D volume's negative predictive value was 90.3%. In a representative case highlighted by the researchers, volumetric tracking flagged progressive expansion <strong>15 months</strong> before the diameter measurement crossed the standard alert threshold — more than a year of earlier warning on the same patient.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why a single diameter measurement falls short
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The gap isn't a fluke of this dataset. An aneurysm sac expands and contracts unevenly, and a single maximum-diameter reading, taken along one axis, can stay flat while the overall volume is already changing. On top of that, manual diameter measurement itself varies by roughly 4-5 millimeters between readers, according to the researchers — noise that is large relative to the thresholds surveillance protocols use to call growth.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That matters because 20-25% of post-EVAR patients go on to develop late sac pressurization or enlargement, while the study also found roughly 60% of sacs are shrinking — meaning a volumetric, percentage-based measurement can account for differences in each patient's baseline anatomy in a way a single absolute diameter cannot. The researchers say prospective studies are now needed to confirm whether earlier volumetric detection actually changes reintervention timing and long-term outcomes; that causal link is not yet established, and the findings have so far been presented at the SSA meeting rather than published in a peer-reviewed journal.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The reporting-burden angle: a new number needs a new field
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                For CT reporting broadly, the practical lesson isn't only "AI detects more." It's that AI is changing the shape of the measurement itself — from a single linear number dictated into a sentence, to a volumetric, percentage-based value generated automatically and attached to a reproducible 3D reconstruction. Structured-reporting templates built around one diameter field, one unit, one threshold, don't have anywhere to put that.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Templates need a volumetric field, not just a bigger diameter box',
                    desc: 'A percentage-change-from-baseline value behaves differently from an absolute millimeter threshold, and reporting templates and alert logic need a discrete structured field for it rather than a free-text addendum.',
                  },
                  {
                    title: 'Reproducibility becomes a reportable property',
                    desc: 'A 98.4% automated QA pass rate and a documented AUC are themselves facts worth carrying into the report — they tell the next reader how much to trust the number, something a hand-measured diameter never communicated.',
                  },
                  {
                    title: 'More precision does not remove the interpretation step',
                    desc: "A more reproducible number still has to be read in clinical context — patient anatomy, comorbidities, prior trend — before it becomes a recommendation. In this study, that step was a vascular surgeon confirming each reconstruction before it informed care.",
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where this fits with AI CT reporting generally
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This study is about aortic surveillance specifically, but the underlying shift — AI producing more precise, reproducible, structured measurements that a clinician still has to interpret — is the same one reshaping <Link to="/blog/how-accurate-is-ai-radiology-reporting/" className="text-xaid-blue-strong underline underline-offset-2">CT reporting</Link> more broadly. AI CT reporting works the same way: the model generates a comprehensive, structured draft, xAID's in-house radiologist reviews every preliminary, and the report reaches the client's reading radiologist ready-to-sign. More precise measurements raise the ceiling on what a report can catch; they don't remove the radiologist from the loop.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What did the Southern Surgical Association study find about AI aneurysm measurement?',
                    a: "Researchers from Sutter's California Pacific Medical Center analyzed 13,523 post-EVAR CT scans from 3,508 patients and found that AI-based 3D aortic volumetry predicted later clinically significant sac expansion more accurately than conventional 2D diameter measurement (ROC AUC 0.868 vs. 0.805, p = 0.003), identifying 333 expanding aneurysm sacs compared with 200 found by diameter alone — 66.5% more. The work was presented at the Southern Surgical Association's 138th Annual Session on December 7, 2026.",
                  },
                  {
                    q: 'How much more aneurysm growth did 3D AI volumetry detect than diameter measurement?',
                    a: '3D volumetry identified 66.5% more expanding aneurysm sacs than 2D diameter measurement (333 vs. 200 cases) and was substantially more sensitive (82.0% vs. 62.5%). In one representative case, 3D volume flagged progressive expansion 15 months before the diameter measurement crossed the standard alert threshold.',
                  },
                  {
                    q: 'Why does diameter-based aneurysm surveillance miss growth that 3D volume catches?',
                    a: "An aneurysm sac is an irregular three-dimensional structure, but standard surveillance has long relied on a single maximum-diameter measurement taken along one axis. That single number is also subject to manual measurement variability of roughly 4-5 millimeters between readers, and it can stay flat even as the sac's volume is changing asymmetrically. Because 20-25% of post-EVAR patients develop late sac pressurization or enlargement, a measurement that is slower to flag that change delays follow-up.",
                  },
                  {
                    q: 'Does AI volumetry replace radiologist or physician review of aneurysm scans?',
                    a: 'No. In the study, a vascular surgeon visually confirmed each AI-generated 3D reconstruction, and the researchers describe the tool as a more precise, reproducible measurement — not an autonomous diagnosis. The same principle applies across CT reporting generally: more precise AI-derived measurements still need a clinician to interpret their significance, and a radiologist to review the findings before the report is ready to sign.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: data presented at the Southern Surgical Association's 138th Annual Session (December 7, 2026), as reported by <a href="https://radiologybusiness.com/topics/artificial-intelligence/ai-based-3d-measurements-significantly-increase-detection-aneurysm-growth" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, <a href="https://www.eurekalert.org/news-releases/1154954" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">EurekAlert</a>, and <a href="https://www.news-medical.net/news/20261208/3D-AI-imaging-outperforms-traditional-scans-in-tracking-aortic-aneurysms.aspx" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">News-Medical</a>. Figures are rounded as reported; the findings have not yet appeared in a peer-reviewed journal.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="More precise measurements still need a radiologist's read"
          sub="That's the model xAID is built on for CT reporting — a structured, comprehensive draft, reviewed in-house, ready for your radiologist to sign. Try it on 5 free studies."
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
              <Link to="/blog/how-accurate-is-ai-radiology-reporting/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">How Accurate Is AI Radiology Reporting?</div>
              </Link>
              <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">AI Technology</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Foundation Models vs Narrow AI in Radiology</div>
              </Link>
              <Link to="/blog/radiology-report-language-precision/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Patient Safety &amp; QA</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Why the Words Radiologists Use Can Delay Care</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default AneurysmGrowthRateAi3dMeasurement;
