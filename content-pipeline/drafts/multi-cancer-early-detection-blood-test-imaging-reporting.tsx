import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const MultiCancerEarlyDetectionBloodTestImagingReporting = () => {
  const post = {
    title: "FDA Approves GRAIL's Multi-Cancer Blood Test — the Imaging Workup Is the Next Bottleneck",
    dateIso: '2026-12-20',
    date: 'December 20, 2026',
    category: 'Screening & Capacity',
    readingTime: 7,
    description: "The FDA approved GRAIL's Galleri multi-cancer early detection blood test on December 15, 2026. A positive signal doesn't diagnose cancer — it triggers confirmatory imaging. Here's what that means for CT/MRI reporting demand.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Multi-Cancer Early Detection Blood Test FDA OK'd | xAID</title>
        <meta name="description" content="FDA approves GRAIL's Galleri multi-cancer early detection blood test. The bottleneck it creates isn't more scans — it's writing decisive rule-out reports fast." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Multi-Cancer Early Detection Blood Test FDA OK'd | xAID" />
        <meta property="og:description" content="FDA approves GRAIL's Galleri multi-cancer early detection blood test. The bottleneck it creates isn't more scans — it's writing decisive rule-out reports fast." />
        <meta property="og:url" content="https://xaid.ai/blog/multi-cancer-early-detection-blood-test-imaging-reporting" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Multi-Cancer Early Detection Blood Test FDA OK'd | xAID" />
        <meta name="twitter:description" content="FDA approves GRAIL's Galleri multi-cancer early detection blood test. The bottleneck it creates isn't more scans — it's writing decisive rule-out reports fast." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/multi-cancer-early-detection-blood-test-imaging-reporting" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/multi-cancer-early-detection-blood-test-imaging-reporting",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "multi-cancer early detection blood test, Galleri FDA approval, liquid biopsy imaging workup, confirmatory imaging, CT reporting volume"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did the FDA approve for GRAIL's Galleri test?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "On December 15, 2026, the FDA approved GRAIL's Galleri through the Premarket Approval (PMA) pathway — its most rigorous device review process — making it the first FDA-approved multi-cancer detection blood test. It's intended for adults 50 and older who are not already being evaluated for suspected cancer, using a single blood draw to look for DNA signals shared across cancer types."
              }
            },
            {
              "@type": "Question",
              "name": "Does a positive Galleri result mean a patient has cancer?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. GRAIL's own approval materials state that a 'Cancer Signal Detected' result requires diagnostic testing with a medically established procedure to evaluate whether cancer is actually present. In the PATHFINDER 2 trial, 77% of positive results were confirmed as cancer — meaning close to a quarter were not, and still required a confirmatory workup to rule it out."
              }
            },
            {
              "@type": "Question",
              "name": "What happens after a positive multi-cancer blood test signal?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The test predicts a 'Cancer Signal Origin' — the organ or tissue most likely involved — which is meant to guide a clinician's choice of follow-up testing. In practice that follow-up is typically imaging (CT, MRI, or PET) or biopsy, since a blood signal alone cannot localize or confirm a tumor."
              }
            },
            {
              "@type": "Question",
              "name": "How accurate is the Galleri test?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In PATHFINDER 2 (35,878 participants), Galleri had 35.0% sensitivity, 99.85% specificity, a 0.15% false-positive rate, and a 77.0% positive predictive value. In the UK's NHS-Galleri trial (142,250 enrolled; first screening round), sensitivity was 31.6%, specificity 99.74%, false-positive rate 0.26%, and positive predictive value 66.2%."
              }
            },
            {
              "@type": "Question",
              "name": "Will Medicare cover the Galleri test?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not yet. The Nancy Gardner Sewell Medicare Multi-Cancer Early Detection Screening Coverage Act, enacted February 3, 2026, sets up a pathway for Medicare coverage, but coverage cannot begin before January 1, 2029, and still requires a CMS national coverage determination. Today, adoption is concentrated among self-pay, employer, and some commercial plans."
              }
            },
            {
              "@type": "Question",
              "name": "What does the Galleri approval mean for imaging centers and teleradiology groups?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It adds a new category of order: scans requested to confirm or rule out an ambiguous molecular signal rather than a localized clinical finding or incidental finding. The scan volume itself may be modest at first given Medicare's 2029 earliest coverage date, but each of these studies needs a clear, decisive report tied to a specific organ-level question — which is a reporting-clarity and turnaround-time problem more than a capacity problem."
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
              GRAIL's multi-cancer early detection blood test just got FDA approval.<br />
              <span className="text-white/60">The bottleneck it creates is in the imaging report, not the scanner.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A blood test can flag that something may be wrong. It can't say what, where, or whether it's really cancer. That job still falls to CT, MRI, or biopsy — and to the radiologist who has to write a clear, confident answer.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '35.0%', label: 'Sensitivity in PATHFINDER 2', sub: '35,878 participants' },
            { stat: '77.0%', label: 'Positive predictive value', sub: 'PATHFINDER 2' },
            { stat: '0.15%', label: 'False-positive rate', sub: 'PATHFINDER 2' },
            { stat: 'Jan 2029', label: 'Earliest Medicare coverage', sub: 'pending CMS decision' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the FDA actually approved
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On December 15, 2026, the <a href="https://www.fda.gov/news-events/press-announcements/first-fda-approval-multi-cancer-detection-blood-test-adults-aged-50-and-older" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">FDA approved GRAIL's Galleri test</a> through its Premarket Approval (PMA) pathway — the agency's most rigorous device review — making it the first FDA-approved multi-cancer detection blood test. It's cleared for adults 50 and older who are <em>not</em> already being evaluated for suspected cancer, using a single blood draw to look for cancer-associated DNA signals.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The FDA's own release describes the test as screening "for cancer signals across dozens of cancer types." <a href="https://grail.com/press-releases/fda-approves-grails-galleri-as-the-first-and-only-approved-multi-cancer-detection-test/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">GRAIL's own announcement</a> is more specific, describing coverage of "approximately 100 distinct cancer types and subtypes with a single blood draw." As a condition of approval, GRAIL must also run a three-year, 35,000-patient post-approval study tracking longitudinal performance and whether patients keep up with guideline-recommended screening after testing, as <a href="https://www.onclive.com/view/fda-approves-galleri-for-multi-cancer-detection-in-adults-ages-50-years-and-older" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">OncLive reported</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This isn't a fringe launch. <a href="https://www.statnews.com/2026/12/15/fda-grants-broad-approval-to-grail-cancer-detection-blood-test/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">STAT News</a> noted the approval came even though the test "produced mixed results in a key trial," after an FDA advisory committee had already backed it. The agency approved it anyway, with guardrails: a mandated follow-up study, and label language that keeps the test firmly in screening-trigger territory rather than diagnosis territory.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A positive signal is not a diagnosis
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                This is the detail that matters most for imaging. GRAIL's approval materials state it plainly: "<em>a result of Cancer Signal Detected requires diagnostic testing with a medically established procedure to evaluate if cancer is present</em>." The test also outputs a predicted "Cancer Signal Origin" — the organ or tissue it thinks is involved — which the FDA says is meant "to help guide follow-up testing by a healthcare provider." As <a href="https://www.medtechdive.com/news/grails-multi-cancer-blood-test-lands-fda-approval/886042/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">MedTech Dive summarized it</a>, a positive signal needs follow-up testing such as imaging or biopsy to confirm cancer.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The accuracy numbers explain why that follow-up matters so much. In the PATHFINDER 2 trial (35,878 participants), Galleri had 35.0% sensitivity and a 77.0% positive predictive value — meaning roughly 1 in 4 "Cancer Signal Detected" results did not turn out to be cancer. In the UK's NHS-Galleri trial (142,250 enrolled; 71,122 in the first screening round, per OncLive), positive predictive value was lower still, at 66.2%, with a 0.26% false-positive rate versus 0.15% in PATHFINDER 2. Every one of those positive signals — true or false — still has to be run down with imaging before anyone knows which it is.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                PATHFINDER 2 vs. NHS-Galleri: the numbers behind the workup
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">Metric</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">PATHFINDER 2 (US/Canada)</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3">NHS-Galleri (UK, round 1)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { metric: 'Participants', p2: '35,878', nhs: '142,250 enrolled; 71,122 tested' },
                      { metric: 'Sensitivity', p2: '35.0%', nhs: '31.6%' },
                      { metric: 'Specificity', p2: '99.85%', nhs: '99.74%' },
                      { metric: 'False-positive rate', p2: '0.15%', nhs: '0.26%' },
                      { metric: 'Positive predictive value', p2: '77.0%', nhs: '66.2%' },
                      { metric: 'Cancer Signal Origin accuracy', p2: '94.3%', nhs: '91.9%' },
                    ].map((row) => (
                      <tr key={row.metric} className="border-b border-gray-100 align-top">
                        <td className="text-[#444] text-[15px] leading-[1.6] font-light py-3 pr-4">{row.metric}</td>
                        <td className="text-[#444] text-[15px] leading-[1.6] font-light py-3 pr-4">{row.p2}</td>
                        <td className="text-[#444] text-[15px] leading-[1.6] font-light py-3">{row.nhs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mb-8">
                Figures as reported by <a href="https://www.onclive.com/view/fda-approves-galleri-for-multi-cancer-detection-in-adults-ages-50-years-and-older" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">OncLive</a>, drawn from GRAIL's FDA submission data.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why the bottleneck lands on reporting, not scanner capacity
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Medicare coverage isn't imminent. The Nancy Gardner Sewell Medicare Multi-Cancer Early Detection Screening Coverage Act, enacted February 3, 2026, lays the legal groundwork, but coverage can't begin before January 1, 2029, and still needs a CMS national coverage determination, as <a href="https://247wallst.com/personal-finance/2026/12/15/medicare-coverage-for-multi-cancer-blood-tests-could-begin-in-2029-but-some-seniors-may-miss-out/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">247wallst reported</a>. GRAIL cut its self-pay price from $949 to $799 the day of approval, so near-term uptake will run through self-pay patients, employer wellness benefits, and some commercial and TRICARE plans rather than a Medicare-driven surge.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That gradual ramp is exactly why imaging centers and teleradiology groups shouldn't read this approval as "brace for a volume spike." The more precise read is a new, slow-building category of order: a scan requested to confirm or rule out a probabilistic, organ-level signal rather than a specific lesion a referring physician already saw, or a symptom a patient already reported. These studies carry a different burden than a routine chest CT — the referring clinician and the patient are both waiting on the report to answer one question: is the Cancer Signal Origin prediction right, or is this one of the roughly 1-in-4 to 1-in-3 positive signals that wasn't cancer at all?
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'The order volume is modest; the stakes per report are not',
                    desc: "With Medicare coverage years away, the number of these confirmatory scans will likely grow in a trickle, not a flood. But each one arrives with an anxious patient and a referring physician who need a decisive answer quickly — not a hedge-filled report that triggers a second round of imaging.",
                  },
                  {
                    title: 'Reports need to speak to a specific organ-level question',
                    desc: "A Cancer Signal Origin prediction gives the ordering physician a target organ, which means the resulting CT, MRI, or PET report has to directly address whether that specific finding is present — a structured, rule-in/rule-out answer, not a generic survey of the study.",
                  },
                  {
                    title: 'Turnaround time carries real psychological weight',
                    desc: "Patients referred off a blood-test signal are waiting to find out if they have cancer. Slow or ambiguous reporting compounds that anxiety in a way routine screening follow-up does not.",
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
                Liquid-biopsy screening like Galleri is a demand-side signal worth tracking even before Medicare coverage arrives: it adds confirmatory CT, MRI, and PET studies to reading lists that are already stretched, and each one needs a structured, organ-specific answer delivered fast. That's the same problem <Link to="/blog/incidental-lung-nodule-malignancy-risk-ai/" className="text-xaid-blue-strong underline underline-offset-2">incidental-finding workups</Link> create today — ambiguous signals that demand clear, timely reports more than they demand more scanners. xAID's foundation model drafts a comprehensive, structured report for every study, an in-house radiologist reviews each preliminary, and it arrives ready-to-sign — built for exactly this kind of high-stakes, rule-out read where clarity and speed both matter.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: "What did the FDA approve for GRAIL's Galleri test?",
                    a: "On December 15, 2026, the FDA approved GRAIL's Galleri through the Premarket Approval (PMA) pathway — its most rigorous device review process — making it the first FDA-approved multi-cancer detection blood test. It's intended for adults 50 and older who are not already being evaluated for suspected cancer, using a single blood draw to look for DNA signals shared across cancer types.",
                  },
                  {
                    q: 'Does a positive Galleri result mean a patient has cancer?',
                    a: "No. GRAIL's own approval materials state that a 'Cancer Signal Detected' result requires diagnostic testing with a medically established procedure to evaluate whether cancer is actually present. In the PATHFINDER 2 trial, 77% of positive results were confirmed as cancer — meaning close to a quarter were not, and still required a confirmatory workup to rule it out.",
                  },
                  {
                    q: 'What happens after a positive multi-cancer blood test signal?',
                    a: "The test predicts a 'Cancer Signal Origin' — the organ or tissue most likely involved — which is meant to guide a clinician's choice of follow-up testing. In practice that follow-up is typically imaging (CT, MRI, or PET) or biopsy, since a blood signal alone cannot localize or confirm a tumor.",
                  },
                  {
                    q: 'How accurate is the Galleri test?',
                    a: 'In PATHFINDER 2 (35,878 participants), Galleri had 35.0% sensitivity, 99.85% specificity, a 0.15% false-positive rate, and a 77.0% positive predictive value. In the UK\'s NHS-Galleri trial (142,250 enrolled; first screening round), sensitivity was 31.6%, specificity 99.74%, false-positive rate 0.26%, and positive predictive value 66.2%.',
                  },
                  {
                    q: 'Will Medicare cover the Galleri test?',
                    a: 'Not yet. The Nancy Gardner Sewell Medicare Multi-Cancer Early Detection Screening Coverage Act, enacted February 3, 2026, sets up a pathway for Medicare coverage, but coverage cannot begin before January 1, 2029, and still requires a CMS national coverage determination. Today, adoption is concentrated among self-pay, employer, and some commercial plans.',
                  },
                  {
                    q: 'What does the Galleri approval mean for imaging centers and teleradiology groups?',
                    a: "It adds a new category of order: scans requested to confirm or rule out an ambiguous molecular signal rather than a localized clinical finding or incidental finding. The scan volume itself may be modest at first given Medicare's 2029 earliest coverage date, but each of these studies needs a clear, decisive report tied to a specific organ-level question — which is a reporting-clarity and turnaround-time problem more than a capacity problem.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://www.medtechdive.com/news/grails-multi-cancer-blood-test-lands-fda-approval/886042/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">MedTech Dive</a>, <a href="https://www.fda.gov/news-events/press-announcements/first-fda-approval-multi-cancer-detection-blood-test-adults-aged-50-and-older" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">FDA press release</a> (December 15, 2026), <a href="https://grail.com/press-releases/fda-approves-grails-galleri-as-the-first-and-only-approved-multi-cancer-detection-test/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">GRAIL press release</a>, <a href="https://www.onclive.com/view/fda-approves-galleri-for-multi-cancer-detection-in-adults-ages-50-years-and-older" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">OncLive</a>, <a href="https://www.statnews.com/2026/12/15/fda-grants-broad-approval-to-grail-cancer-detection-blood-test/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">STAT News</a>, and <a href="https://247wallst.com/personal-finance/2026/12/15/medicare-coverage-for-multi-cancer-blood-tests-could-begin-in-2029-but-some-seniors-may-miss-out/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">247wallst</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="More ambiguous signals are coming. Reports still need to be clear."
          sub="xAID drafts structured, radiologist-reviewed CT and MRI reports — ready-to-sign — so rule-out studies don't add to turnaround time. Try it on 5 free studies."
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
              <Link to="/blog/incidental-lung-nodule-malignancy-risk-ai/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">AI Malignancy Risk Models for Incidental Lung Nodules</div>
              </Link>
              <Link to="/blog/lung-cancer-screening-ct-criteria/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Screening &amp; Capacity</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Simpler Lung Cancer Screening Criteria Could Mean a Lot More Chest CTs</div>
              </Link>
              <Link to="/blog/how-ai-cuts-mri-wait-times/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Workflow &amp; Throughput</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">AI Cut MRI Wait Times by 60% — But Faster Scans Just Move the Bottleneck</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default MultiCancerEarlyDetectionBloodTestImagingReporting;
