import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const HospitalCyberattackReportingContinuity = () => {
  const post = {
    title: 'A Hospital Cyberattack Shut Down Imaging for 5+ Weeks. The Real Gap Was Reporting Continuity',
    dateIso: '2026-12-08',
    date: 'December 8, 2026',
    category: 'Market & Policy',
    readingTime: 8,
    description: "A New Hampshire hospital's radiology and lab services have been suspended for more than five weeks after a cyberattack. The slower failure wasn't IT recovery — it was having no backup reporting pathway when the primary systems went down.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Hospital Cyberattack: The Reporting-Continuity Gap | xAID</title>
        <meta name="description" content="A hospital cyberattack suspended imaging for 5+ weeks and triggered ambulance diversion. Why reporting continuity, not just IT recovery, is the real gap." />
        <link rel="canonical" href="https://xaid.ai/blog/hospital-cyberattack-radiology-reporting-continuity" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Hospital Cyberattack: The Reporting-Continuity Gap | xAID" />
        <meta property="og:description" content="A hospital cyberattack suspended imaging for 5+ weeks and triggered ambulance diversion. Why reporting continuity, not just IT recovery, is the real gap." />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hospital Cyberattack: The Reporting-Continuity Gap | xAID" />
        <meta name="twitter:description" content="A hospital cyberattack suspended imaging for 5+ weeks and triggered ambulance diversion. Why reporting continuity, not just IT recovery, is the real gap." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/hospital-cyberattack-radiology-reporting-continuity" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/hospital-cyberattack-radiology-reporting-continuity",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "hospital cyberattack, radiology reporting continuity, teleradiology business continuity, ransomware imaging downtime, ambulance diversion cyberattack"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Which hospital had a 5-week imaging outage from a cyberattack?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Monadnock Community Hospital, a 25-bed facility in Peterborough, New Hampshire, detected a network outage on November 8, 2026 and confirmed on November 16 that it was caused by a cyber incident. Outpatient radiology and laboratory services remained suspended and the hospital remained on ambulance diversion into early December, more than five weeks later, with federal law enforcement investigating."
              }
            },
            {
              "@type": "Question",
              "name": "How long does it typically take a hospital to recover from a ransomware attack?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Sophos's 2026 State of Ransomware in Healthcare report, based on 167 healthcare IT and cybersecurity leaders surveyed in early 2026, found healthcare organizations took an average of 3.87 weeks to fully recover from a ransomware attack — more than a week longer than the 2.80-week cross-sector average — and only 35% recovered within a week, the lowest rate of any sector surveyed."
              }
            },
            {
              "@type": "Question",
              "name": "Does a hospital cyberattack measurably affect patient outcomes, not just IT systems?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. A study published in the American Economic Journal: Economic Policy found that hospital patient volume fell 17–24% in the week of a ransomware attack, and among patients already admitted when the attack began, in-hospital mortality rose by 34–38%. Separately, an analysis cited by trade press found at least 65 cyberattacks disrupted care at US hospitals between 2022 and September 2026, roughly one a month."
              }
            },
            {
              "@type": "Question",
              "name": "What is a backup reporting pathway and why do imaging centers need one before a cyberattack happens?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A backup reporting pathway is a pre-arranged, tested way to keep generating radiology reports — through teleradiology, AI-assisted drafting, or an alternate secure workflow — when the primary PACS, RIS, or hospital network is down. Because the primary systems used for registration, lab, and radiology are often the last ones rebuilt after an attack, a hospital without an alternate path has no option but to suspend imaging and divert ambulances for as long as IT recovery takes, which recent incidents show can run five weeks or more."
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
              A hospital cyberattack shut down imaging for 5+ weeks.<br />
              <span className="text-white/60">The real gap was reporting continuity.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              Five weeks after a cyber incident, a New Hampshire hospital is still on ambulance diversion with outpatient radiology and lab services suspended. The headline is the hack. The operational failure underneath it is that reporting capacity had no fallback — only IT recovery did.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '5+ weeks', label: 'Imaging and lab suspended', sub: 'Monadnock Community Hospital, NH' },
            { stat: '3.87 wks', label: 'Avg. healthcare recovery', sub: 'vs 2.80 wks cross-sector, 2026' },
            { stat: '65+', label: 'US hospital cyberattacks', sub: 'since 2022, disrupting care, ~1/mo' },
            { stat: '34–38%', label: 'Rise in inpatient mortality', sub: 'during an active ransomware attack' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A 25-bed hospital, five weeks offline
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Monadnock Community Hospital, a 25-bed facility in Peterborough, New Hampshire, detected a network outage on November 8, 2026 that took down phones and internal systems. On November 16, the hospital confirmed what local reporting had suspected: the outage was caused by a cyber incident (<a href="https://ledgertranscript.com/2026/11/17/monadnock-community-hospital-cyber-incident/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Monadnock Ledger-Transcript</a>). Ambulances had already been diverted away from the emergency department starting November 9 (<a href="https://ledgertranscript.com/2026/11/17/monadnock-community-hospital-cyber-incident/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Monadnock Ledger-Transcript</a>).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                More than five weeks later, as <a href="https://radiologybusiness.com/topics/health-it/cybersecurity/imaging-services-remain-suspended-5-weeks-after-cyber-incident-new-hampshire-hospital" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business reported</a>, outpatient radiology and laboratory services remain suspended and the hospital is still on ambulance diversion. The emergency department has stayed open 24/7 throughout, and clinician offices, rehab, and physical therapy have continued on paper and manual workarounds, but outpatient imaging — X-ray, mammography, MRI — and lab testing have not come back, and some major elective surgeries have been postponed (<a href="https://ledgertranscript.com/2026/12/02/mch-computer-outage-fourth-week/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Monadnock Ledger-Transcript</a>).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The outage has outlasted the hospital's own projections. An original restoration target of November 30 came and went; by early December, leadership told reporters the process "could jeopardize the integrity of the information and systems we are working to recover" if rushed, and that they could not give a "definitive timeline for full restoration," with an investigation involving federal law enforcement that could take months (Monadnock Ledger-Transcript). Ambulance diversion has strained the regional system: nearby Cheshire Medical Center in Keene reported a "significant increase in patient arrivals" and asked EMS crews to route non-critical patients to Manchester or Concord hospitals when medically safe (<a href="https://www.keenesentinel.com/news/local/monadnock-community-hospital-diversion-affects-cheshire-medical-in-keene-nh/article_11fae928-3d37-40d7-a7ba-693799dca34a.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">The Keene Sentinel</a>).
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why weeks, not days — and why radiology is last back
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Monadnock's timeline is not an outlier. Sophos's 2026 <em>State of Ransomware in Healthcare</em> report, drawn from 167 healthcare IT and cybersecurity leaders surveyed in early 2026, found that healthcare organizations hit by ransomware took an average of <strong>3.87 weeks</strong> to fully recover — more than a week longer than the 2.80-week average across all industries the report covered — and just <strong>35%</strong> recovered within a week, the lowest share of any sector studied (<a href="https://www.sophos.com/en-us/blog/the-state-of-ransomware-in-healthcare-2026" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Sophos</a>).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Hospital leadership has pointed directly at the reason: ambulance diversion will not end until the hospital's core registration, laboratory, and radiology systems are fully operational again (Monadnock Ledger-Transcript). Rebuilding those specific systems — the ones imaging and reporting depend on — is what has stretched a projected restoration window into a fifth and sixth week, with no definitive new timeline offered.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                This is not a rare event, and the stakes are not just operational
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                An analysis cited in trade press found at least <strong>65 cyberattacks</strong> disrupted patient care at US hospitals and health systems between January 2022 and September 2026 — roughly one a month — with ambulance diversion, canceled surgeries, and canceled appointments among the documented impacts (<a href="https://www.paubox.com/blog/over-65-cyberattacks-disrupted-patient-care-since-2022-analysis-finds" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Paubox</a>, reporting on analysis from The Health Management Academy).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The clinical cost of that downtime is now quantified, not just anecdotal. A peer-reviewed study in the <em>American Economic Journal: Economic Policy</em> found that hospital patient volume fell <strong>17–24%</strong> in the week of a ransomware attack, and — more striking — among patients already admitted when an attack began, in-hospital mortality rose by <strong>34–38%</strong> (<a href="https://doi.org/10.1257/pol.20240594" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Neprash, McGlave &amp; Nikpay, 2026</a>). A cyberattack on a hospital is not an IT line item; it is a measurable patient-safety event, and imaging and reporting capacity sit squarely inside the window where that risk accumulates.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The gap: IT recovery and reporting continuity are treated as the same plan
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Most hospital incident-response plans are written for IT: isolate the breach, rebuild servers, validate data integrity, restore systems in a defined order. Far fewer plans treat the <em>reporting workflow</em> — the part where a radiologist actually produces a signed report on a study — as a separate continuity problem with its own fallback. When the primary RIS/PACS goes down, both collapse together, because nothing was built to let one survive without the other.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That distinction is the difference between a hospital that can keep reading emergent and outpatient studies through an alternate pathway while its core systems are rebuilt, and one that has no choice but total suspension and indefinite ambulance diversion:
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]"> </th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">No backup reporting pathway</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">Pre-arranged backup pathway</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#444] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Imaging during the outage</td>
                      <td className="py-3 pr-4">Suspended outright until primary systems are rebuilt and validated</td>
                      <td className="py-3">Emergent and routed studies keep moving through an alternate workflow</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Ambulance diversion</td>
                      <td className="py-3 pr-4">Tied to full IT recovery timeline — can run five-plus weeks</td>
                      <td className="py-3">Can end sooner once core clinical capability, not every system, is restored</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Backlog when systems return</td>
                      <td className="py-3 pr-4">Weeks of unread, un-reported studies stacked at once</td>
                      <td className="py-3">Smaller backlog; reporting never fully stopped</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Planning status</td>
                      <td className="py-3 pr-4">Exists only as an IT disaster-recovery plan</td>
                      <td className="py-3">Reporting continuity tested as its own plan, separate from IT rebuild</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What a pre-arranged plan actually requires
              </h2>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'A reporting pathway that doesn’t depend on the primary RIS/PACS',
                    desc: 'A teleradiology relationship or AI-assisted drafting workflow that can run on a separate, independently hosted system is only useful in a crisis if it was integrated and tested before the crisis — not something procured during week three of an outage.',
                  },
                  {
                    title: 'A tested failover for image transfer, not a contract on a shelf',
                    desc: 'Business-associate agreements and vendor contracts don’t move images. A failover plan needs a validated route to get studies out of a compromised network and into an alternate reporting pipeline, exercised on a schedule the same way disaster-recovery drills are.',
                  },
                  {
                    title: 'Capacity sized for the worst week, not the average week',
                    desc: 'A backup pathway that can only absorb a handful of studies a day collapses the moment a real outage hits. Reporting-capacity planning for a cyber incident has to assume full outpatient and ED volume for weeks, because that is what recent incidents actually look like.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This is the operational case for treating reporting capacity as a distinct continuity plan from IT recovery, the way imaging centers and <Link to="/blog/how-to-choose-a-teleradiology-company/" className="text-xaid-blue-strong underline underline-offset-2">teleradiology partners</Link> already plan around radiologist shortages and coverage gaps. An AI-assisted CT reporting workflow is built to run as a cloud-hosted layer that can sit alongside — or temporarily stand in for — a primary RIS/PACS: studies route in, a structured draft report comes back fast, and xAID's in-house radiologist reviews every preliminary before it reaches a facility ready-to-sign by the client's own reading radiologist. For a hospital planning for the next cyber incident rather than reacting to one, that's a second pathway for getting reports out that doesn't live inside the same network that just got encrypted.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Which hospital had a 5-week imaging outage from a cyberattack?',
                    a: 'Monadnock Community Hospital, a 25-bed facility in Peterborough, New Hampshire, detected a network outage on November 8, 2026 and confirmed on November 16 that it was caused by a cyber incident. Outpatient radiology and laboratory services remained suspended and the hospital remained on ambulance diversion into early December, more than five weeks later, with federal law enforcement investigating.',
                  },
                  {
                    q: 'How long does it typically take a hospital to recover from a ransomware attack?',
                    a: "Sophos's 2026 State of Ransomware in Healthcare report, based on 167 healthcare IT and cybersecurity leaders surveyed in early 2026, found healthcare organizations took an average of 3.87 weeks to fully recover from a ransomware attack — more than a week longer than the 2.80-week cross-sector average — and only 35% recovered within a week, the lowest rate of any sector surveyed.",
                  },
                  {
                    q: 'Does a hospital cyberattack measurably affect patient outcomes, not just IT systems?',
                    a: 'Yes. A study published in the American Economic Journal: Economic Policy found that hospital patient volume fell 17–24% in the week of a ransomware attack, and among patients already admitted when the attack began, in-hospital mortality rose by 34–38%. Separately, an analysis cited by trade press found at least 65 cyberattacks disrupted care at US hospitals between 2022 and September 2026, roughly one a month.',
                  },
                  {
                    q: 'What is a backup reporting pathway and why do imaging centers need one before a cyberattack happens?',
                    a: 'A backup reporting pathway is a pre-arranged, tested way to keep generating radiology reports — through teleradiology, AI-assisted drafting, or an alternate secure workflow — when the primary PACS, RIS, or hospital network is down. Because the primary systems used for registration, lab, and radiology are often the last ones rebuilt after an attack, a hospital without an alternate path has no option but to suspend imaging and divert ambulances for as long as IT recovery takes, which recent incidents show can run five weeks or more.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/health-it/cybersecurity/imaging-services-remain-suspended-5-weeks-after-cyber-incident-new-hampshire-hospital" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>; <a href="https://www.nhpr.org/nh-news/2026-11-23/cyber-incident-monadnock-community-hospital-peterborough-newhampshire" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">New Hampshire Public Radio</a>; <a href="https://ledgertranscript.com/2026/12/02/mch-computer-outage-fourth-week/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Monadnock Ledger-Transcript</a>; <a href="https://www.keenesentinel.com/news/local/monadnock-community-hospital-diversion-affects-cheshire-medical-in-keene-nh/article_11fae928-3d37-40d7-a7ba-693799dca34a.html" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">The Keene Sentinel</a>; <a href="https://www.sophos.com/en-us/blog/the-state-of-ransomware-in-healthcare-2026" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Sophos, State of Ransomware in Healthcare 2026</a>; <a href="https://www.paubox.com/blog/over-65-cyberattacks-disrupted-patient-care-since-2022-analysis-finds" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Paubox</a>; and Neprash, McGlave &amp; Nikpay, "Hacked to Pieces? The Effects of Ransomware Attacks on Hospitals and Patients," <em>American Economic Journal: Economic Policy</em> (2026), <a href="https://doi.org/10.1257/pol.20240594" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1257/pol.20240594</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Build reporting continuity before the next outage, not during it"
          sub="A cloud-based AI reporting workflow can run alongside your primary RIS/PACS — not inside it. See how xAID's radiologist-reviewed, ready-to-sign reports fit into a real continuity plan."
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
              <Link to="/blog/medical-device-cybersecurity/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Cybersecurity</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Medical Device Cybersecurity: What the CISA DICOM Advisory Means for AI Imaging Buyers</div>
              </Link>
              <Link to="/blog/how-to-choose-a-teleradiology-company/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Teleradiology</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">How to Choose a Teleradiology Company: A Buyer's Guide</div>
              </Link>
              <Link to="/blog/remote-radiology-reading-throughput-bottleneck/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Remote Radiology Reading Hit 71%. The Bottleneck Moved to Throughput</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default HospitalCyberattackReportingContinuity;
