import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const CardiacPetImagingProtocolUpdate = () => {
  const post = {
    title: 'Cardiac PET Imaging Gets Its First Protocol Update in a Decade',
    dateIso: '2026-12-03',
    date: 'December 3, 2026',
    category: 'Radiology Reporting',
    readingTime: 6,
    description: "ASNC and SNMMI published the first major update to cardiac PET radiotracer and protocol guidance since 2016. What changed, and why standardizing acquisition doesn't automatically standardize the report it produces.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Cardiac PET Imaging Protocol Update in a Decade | xAID</title>
        <meta name="description" content="ASNC and SNMMI updated cardiac PET radiotracer protocol guidance for the first time since 2016 - and why that doesn't standardize reporting." />
        <link rel="canonical" href="https://xaid.ai/blog/cardiac-pet-imaging-protocol-update" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Cardiac PET Imaging Protocol Update in a Decade | xAID" />
        <meta property="og:description" content="ASNC and SNMMI updated cardiac PET radiotracer protocol guidance for the first time since 2016 - and why that doesn't standardize reporting." />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Cardiac PET Imaging Protocol Update in a Decade | xAID" />
        <meta name="twitter:description" content="ASNC and SNMMI updated cardiac PET radiotracer protocol guidance for the first time since 2016 - and why that doesn't standardize reporting." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/cardiac-pet-imaging-protocol-update" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/cardiac-pet-imaging-protocol-update",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "cardiac PET imaging, nuclear cardiology guideline, PET radiotracer protocol, ASNC guideline, structured radiology reporting"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What changed in the 2026 ASNC/SNMMI cardiac PET imaging guideline?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The American Society of Nuclear Cardiology (ASNC), with the Society of Nuclear Medicine and Molecular Imaging (SNMMI), published updated radiotracer and protocol recommendations for cardiac PET imaging on December 2, 2026 in the Journal of Nuclear Cardiology. It adds comprehensive sections on oxygen-15 water and F-18 flurpiridaz, expands guidance on rubidium-82 generator infusion approaches, updates standard and rapid nitrogen-13 ammonia protocols, and revises dosing, delivery, and stress-timing recommendations to support myocardial blood flow and flow reserve quantification."
              }
            },
            {
              "@type": "Question",
              "name": "Why hadn't the cardiac PET protocol guideline been updated in 10 years?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The prior version dated to 2016. Writing committee chair Edward J. Miller, MD, PhD, said cardiac PET has changed dramatically since then — in the technologies and radiotracers available and in how quantitative myocardial blood flow is used across a broader range of cardiovascular conditions — which is what prompted the first major revision."
              }
            },
            {
              "@type": "Question",
              "name": "Does standardizing PET acquisition protocols also standardize PET reporting?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. The guideline standardizes how the scan is acquired — dosing, radiotracer delivery, and stress timing — not how the findings are written up afterward. A structured protocol run on two different scanners can still produce two differently organized, differently worded reports, because acquisition standards and reporting standards are governed separately."
              }
            },
            {
              "@type": "Question",
              "name": "How does this connect to AI in radiology reporting?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It illustrates a pattern seen across imaging: societies standardize how a scan is performed well before anyone standardizes how it's reported. In CT, that's the gap AI-structured reporting is built to close — not by changing acquisition, but by producing a consistent, structured draft report regardless of who reads the images or which site they sit at, with in-house review on every case and the final report ready-to-sign by the client's radiologist."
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
                Radiology Reporting
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              Cardiac PET imaging gets its first protocol update in a decade.<br />
              <span className="text-white/60">Reporting hasn't caught up.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              ASNC and SNMMI just rewrote how cardiac PET scans should be acquired for the first time since 2016. It's a clean example of a pattern that shows up across imaging: acquisition gets standardized long before reporting does.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '10 years', label: 'Since the last major update', sub: 'ASNC guideline, 2016 → 2026' },
            { stat: '4', label: 'PET perfusion radiotracers covered', sub: 'Rb-82, N-13 ammonia, O-15 water, F-18 flurpiridaz' },
            { stat: '18', label: 'Writing committee authors', sub: 'multidisciplinary, peer-reviewed' },
            { stat: 'Dec 2, 2026', label: 'Published in J Nucl Cardiol', sub: 'joint ASNC/SNMMI standard' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The update, in brief
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On December 2, 2026, the American Society of Nuclear Cardiology (ASNC), with the Society of Nuclear Medicine and Molecular Imaging (SNMMI), published the <a href="https://doi.org/10.1016/j.nuclcard.2026.102999" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">2026 ASNC Guideline/SNMMI Procedure Standard for Positron Emission Tomography (PET) Radiotracers and Protocols in Nuclear Cardiology Procedures</a> in the <em>Journal of Nuclear Cardiology</em> — the first major revision to this guidance since 2016.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Writing committee chair Edward J. Miller, MD, PhD, FASNC, explained the rationale in comments <a href="https://www.auntminnie.com/clinical-news/molecular-imaging/news/16579746/asnc-updates-cardiac-pet-radiotracer-protocol-guideline" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reported by AuntMinnie</a>: "Cardiac PET has changed dramatically over the past decade, from the technologies and radiotracers available to the way we use quantitative myocardial blood flow and PET imaging across a broader range of cardiovascular conditions." Krishna K. Patel, MD, MSc, FASNC co-chaired the committee; Vasken Dilsizian, MD, MASNC served as senior author.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The document adds comprehensive new sections on oxygen-15 water and F-18 flurpiridaz — both relatively recent additions to the cardiac PET perfusion toolkit — alongside updated recommendations for rubidium-82 generator infusion approaches and new standard and rapid protocols for nitrogen-13 ammonia. It also revises dosing, radiotracer-delivery, and stress-timing guidance to support quantification of myocardial blood flow (MBF) and myocardial flow reserve (MFR), and updates preparation guidance for F-18 FDG PET used in cardiac sarcoidosis and cardiovascular device infection imaging, as <a href="https://radiologybusiness.com/topics/medical-imaging/nuclear-medicine/pet-ct/nuclear-medicine-experts-update-cardiac-pet-protocol-guidance-1st-time-decade" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business reported</a>.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What actually changed
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">Area</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">2016 guideline</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3">2026 update</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Perfusion radiotracers', 'Rb-82, N-13 ammonia', 'Adds O-15 water and F-18 flurpiridaz'],
                      ['Rb-82 generator use', 'Basic guidance', 'Expanded infusion-approach detail'],
                      ['N-13 ammonia protocols', 'Standard protocol', 'Standard plus new rapid protocol'],
                      ['Flow quantification', 'Limited', 'Updated dosing/stress timing to support MBF & MFR'],
                      ['Non-perfusion indications', 'Not covered in depth', 'Updated FDG-PET prep for sarcoidosis, device infection'],
                    ].map((row) => (
                      <tr key={row[0]} className="border-b border-gray-100">
                        <td className="text-[#0D0D0D] text-[14px] font-medium py-3 pr-4 align-top">{row[0]}</td>
                        <td className="text-[#666] text-[14px] font-light py-3 pr-4 align-top">{row[1]}</td>
                        <td className="text-[#666] text-[14px] font-light py-3 align-top">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Every item on that list is about acquisition: what to inject, how much, how fast, and when to stress the patient relative to the scan. None of it specifies how the resulting findings should be structured in the report that reaches a referring cardiologist.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A familiar gap: acquisition gets standardized first
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                This is not a new pattern. Contrast administration protocols in CT were standardized across sites years ago — timing, volume, injection rate — while the <Link to="/blog/radiology-reporting-standards-contrast-parallel/" className="text-xaid-blue-strong underline underline-offset-2">reports describing what those contrast-enhanced scans show</Link> still vary by radiologist, by site, and by dictation habit. Cardiac PET is now following the same trajectory: the society has standardized how the dose is delivered and the images are acquired, which is a genuine improvement for comparability of blood-flow numbers between labs. It has not standardized how the interpreting physician writes up perfusion defects, viability findings, or an incidental FDG-avid node.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That gap matters because acquisition and reporting solve different problems. A uniform protocol makes a flow-reserve value from one lab comparable to another lab's. A uniform report structure makes a finding easy to find, easy to compare against a prior study, and easy to act on quickly — none of which a radiotracer protocol can deliver on its own.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where this fits with AI-structured reporting
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                xAID's work is in CT reporting, not nuclear cardiology — so this guideline doesn't change anything xAID ships today. But the underlying logic is the same one CT reporting runs into: once a scan type reaches a mature, standardized acquisition protocol, the next bottleneck is almost always the report, not the pixels. In CT, that's the problem AI-structured reporting is built to address — producing a consistent, structured draft from the images themselves, so the report format doesn't depend on which site or which reader handled the case, with every case still reviewed and the final report ready-to-sign by the client's radiologist.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What changed in the 2026 ASNC/SNMMI cardiac PET imaging guideline?',
                    a: 'The American Society of Nuclear Cardiology (ASNC), with the Society of Nuclear Medicine and Molecular Imaging (SNMMI), published updated radiotracer and protocol recommendations for cardiac PET imaging on December 2, 2026 in the Journal of Nuclear Cardiology. It adds comprehensive sections on oxygen-15 water and F-18 flurpiridaz, expands guidance on rubidium-82 generator infusion approaches, updates standard and rapid nitrogen-13 ammonia protocols, and revises dosing, delivery, and stress-timing recommendations to support myocardial blood flow and flow reserve quantification.',
                  },
                  {
                    q: "Why hadn't the cardiac PET protocol guideline been updated in 10 years?",
                    a: 'The prior version dated to 2016. Writing committee chair Edward J. Miller, MD, PhD, said cardiac PET has changed dramatically since then — in the technologies and radiotracers available and in how quantitative myocardial blood flow is used across a broader range of cardiovascular conditions — which is what prompted the first major revision.',
                  },
                  {
                    q: 'Does standardizing PET acquisition protocols also standardize PET reporting?',
                    a: "No. The guideline standardizes how the scan is acquired — dosing, radiotracer delivery, and stress timing — not how the findings are written up afterward. A structured protocol run on two different scanners can still produce two differently organized, differently worded reports, because acquisition standards and reporting standards are governed separately.",
                  },
                  {
                    q: 'How does this connect to AI in radiology reporting?',
                    a: "It illustrates a pattern seen across imaging: societies standardize how a scan is performed well before anyone standardizes how it's reported. In CT, that's the gap AI-structured reporting is built to close — not by changing acquisition, but by producing a consistent, structured draft report regardless of who reads the images or which site they sit at, with in-house review on every case and the final report ready-to-sign by the client's radiologist.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: Miller EJ, Patel KK, Dilsizian V, et al. "2026 American Society of Nuclear Cardiology guideline/Society of Nuclear Medicine &amp; Molecular Imaging procedure standard for positron emission tomography radiotracers and protocols in nuclear cardiology procedures." <em>J Nucl Cardiol</em>. 2026. <a href="https://doi.org/10.1016/j.nuclcard.2026.102999" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">https://doi.org/10.1016/j.nuclcard.2026.102999</a>. As reported by <a href="https://radiologybusiness.com/topics/medical-imaging/nuclear-medicine/pet-ct/nuclear-medicine-experts-update-cardiac-pet-protocol-guidance-1st-time-decade" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a> and <a href="https://www.auntminnie.com/clinical-news/molecular-imaging/news/16579746/asnc-updates-cardiac-pet-radiotracer-protocol-guideline" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">AuntMinnie</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Acquisition is standardized. Is your reporting?"
          sub="See how AI-structured CT reporting turns images into a consistent, radiologist-reviewed, ready-to-sign report — try it on 5 free studies."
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
              <Link to="/blog/radiology-reporting-standards-contrast-parallel/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Radiology Reporting</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Contrast Protocols Got Standardized. Reports Still Haven't.</div>
              </Link>
              <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">AI Technology</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Foundation Models vs Narrow AI in Radiology</div>
              </Link>
              <Link to="/blog/acr-ai-accreditation-vendor-selection/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Regulatory &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">ACR's New AI Accreditation Program</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default CardiacPetImagingProtocolUpdate;
