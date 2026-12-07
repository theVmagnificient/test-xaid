import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const PriorAuthorizationReformReportingCapacityChecklist = () => {
  const post = {
    title: "The House Passed Prior Authorization Reform. Here's What to Fix Before the Senate Does Too.",
    dateIso: '2026-12-07',
    date: 'December 7, 2026',
    category: 'Market & Policy',
    readingTime: 8,
    description:
      "The House passed Medicare Advantage prior authorization reform (H.R. 3514) on Dec. 2, 2026, by voice vote. Before the Senate acts, here's what imaging centers should fix so faster approvals don't just move the backlog downstream.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Prior Authorization Reform: Get Reporting Ready | xAID</title>
        <meta name="description" content="The House passed Medicare Advantage prior authorization reform (H.R. 3514) by voice vote Dec. 2, 2026. What imaging centers should fix before the Senate votes." />
        <link rel="canonical" href="https://xaid.ai/blog/prior-authorization-reform-reporting-capacity-checklist" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Prior Authorization Reform: Get Reporting Ready | xAID" />
        <meta property="og:description" content="The House passed Medicare Advantage prior authorization reform (H.R. 3514) by voice vote Dec. 2, 2026. What imaging centers should fix before the Senate votes." />
        <meta property="og:url" content="https://xaid.ai/blog/prior-authorization-reform-reporting-capacity-checklist" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Prior Authorization Reform: Get Reporting Ready | xAID" />
        <meta name="twitter:description" content="The House passed Medicare Advantage prior authorization reform (H.R. 3514) by voice vote Dec. 2, 2026. What imaging centers should fix before the Senate votes." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/prior-authorization-reform-reporting-capacity-checklist" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/prior-authorization-reform-reporting-capacity-checklist",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "prior authorization reform, Medicare Advantage prior authorization, Improving Seniors Timely Access to Care Act, H.R. 3514, radiology reporting capacity, imaging throughput"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What did the House pass on Medicare Advantage prior authorization?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "On December 2, 2026, the U.S. House of Representatives passed the Improving Seniors' Timely Access to Care Act (H.R. 3514) by voice vote. The bipartisan bill, led by Reps. Mike Kelly, Suzan DelBene, John Joyce and Ami Bera and backed by more than 300 House cosponsors, would require Medicare Advantage plans to build a standardized electronic prior authorization system, issue real-time decisions for routinely approved services, meet set decision timeframes, and publicly report plan-level prior authorization data, with all of these requirements taking effect together for plan years beginning January 1, 2029."
              }
            },
            {
              "@type": "Question",
              "name": "Has the Improving Seniors' Timely Access to Care Act become law?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not yet. The bill still needs to pass the Senate, where a companion measure, S. 1816, has more than 70 cosponsors but had not been voted out of committee as of early December 2026. A nearly identical bill passed the House unanimously by voice vote in September 2022 and then stalled in the Senate despite 60 Senate cosponsors, so House passage alone has not historically guaranteed the bill becomes law."
              }
            },
            {
              "@type": "Question",
              "name": "Why might faster prior authorization increase radiology reporting backlogs?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Prior authorization reform speeds up only the payer-approval stage of an imaging order — it does not add radiologists. A 2026 study in the Journal of the American College of Radiology covering 46.4 million imaging exams across 167 facilities found exam volume grew 31% from 2018 to 2024 while the radiologist workforce in the same sample grew only 24%. If electronic, real-time approvals clear a backlog of previously delayed orders faster, that volume reaches the reading room sooner, concentrating more pressure on a reporting capacity that was already strained before the bill passed."
              }
            },
            {
              "@type": "Question",
              "name": "What should imaging centers do before the Senate votes on prior authorization reform?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Imaging centers, teleradiology groups and hospital radiology departments should use the time before Senate action as a planning window rather than wait for a backlog to appear: measure current turnaround-time baselines, line up surge reporting capacity, make sure urgent studies get prioritized for fast reporting as well as fast approval, and model what a 10-20% volume increase would do to existing radiologist capacity before it happens with real patients."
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
              The House passed prior-auth reform for Medicare Advantage imaging.<br />
              <span className="text-white/60">Here's the readiness checklist to run before the Senate does too.</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              The Improving Seniors' Timely Access to Care Act cleared the House by voice vote on December 2, 2026, after seven years of advocacy. It still needs the Senate. That gap is a planning window — the moment to make sure reporting capacity can absorb the volume that faster approvals will eventually unlock, instead of finding out the hard way after it does.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: 'Dec 2, 2026', label: 'House passed H.R. 3514', sub: 'by voice vote' },
            { stat: '300+', label: 'House cosponsors', sub: 'bipartisan' },
            { stat: '95%', label: 'MDs: prior auth delays care', sub: 'AMA survey, May 2026' },
            { stat: '31% vs 24%', label: 'Exam vs workforce growth', sub: 'JACR, 2018–2024' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What actually happened on December 2
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The House of Representatives passed the <a href="https://www.govinfo.gov/app/details/BILLS-119hr3514eh" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Improving Seniors' Timely Access to Care Act</a> (H.R. 3514) by voice vote on December 2, 2026, as <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/us-house-passes-radiologist-backed-bill-cut-red-tape-medicare-advantage" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business reported</a>. The bipartisan bill, led by Reps. Mike Kelly, Suzan DelBene, John Joyce and Ami Bera, carries more than <strong>300 House cosponsors</strong>. "Physicians should be spending their time caring for patients, not on the phone with insurance companies trying to get treatments approved," <a href="https://bera.house.gov/news/press-releases/house-passes-bera-led-bipartisan-legislation-to-improve-healthcare-access-for-seniors" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Rep. Bera said</a> after the vote.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                This is not a new idea picking up sudden momentum — it's the opposite. The bill was first introduced in 2019, and a <a href="https://www.newswise.com/articles/seven-years-in-the-making-house-passes-improving-seniors-timely-access-to-care-act" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">seven-year advocacy effort</a> from physician groups has now cleared the House twice. A near-identical version, <a href="https://delbene.house.gov/news/documentsingle.aspx?DocumentID=3221" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">passed the House unanimously by voice vote in September 2022</a> with 60 Senate cosponsors behind a companion bill — and the Senate never took it up. That history matters for how imaging centers should read this moment: House passage is real progress, but it is not enactment, and the bill's own recent past shows the two are not the same thing.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This time, the companion bill is S. 1816, with more than 70 Senate cosponsors — but as of early December it had not been voted out of committee. The Medical Group Management Association, whose own 2026 burden survey places prior authorization among the top administrative burdens medical groups report, is <a href="https://www.medicaleconomics.com/view/house-passes-medicare-advantage-prior-authorization-reform-physicians-press-senate" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">pressing the Senate to act before year-end</a>. Whether that happens — this year or next — is genuinely open.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the bill would actually change
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                H.R. 3514 would require Medicare Advantage plans — which cover more than <strong>35 million</strong> seniors — to build a standardized electronic prior authorization system, issue real-time decisions for services that are routinely approved, meet HHS-set decision timeframes for standard and expedited requests, and publicly report plan-level prior authorization data, according to the bill's <a href="https://kelly.house.gov/media/press-releases/kelly-delbene-joyce-bera-applaud-us-house-passage-improving-seniors-timely" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">sponsors' summary</a>. Per the <a href="https://www.govinfo.gov/app/details/BILLS-119hr3514eh" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">bill text</a>, these requirements don't phase in separately — the electronic system, the transparency reporting, and the enrollee-protection standards all take effect together, for Medicare Advantage plan years beginning January 1, 2029.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That electronic, real-time piece is the part that matters most for imaging. Today, an approved CT or MRI order can still sit in a payer's queue for days. A system built to decide routine cases instantly, and everything else inside a fixed clock, removes that scheduling-side delay — the time between "ordered" and "cleared to schedule." It does not touch what happens after the scan is performed: reading, reporting and sign-off.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The bottleneck this bill doesn't touch
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Removing a delay at approval doesn't remove the downstream constraint at reporting — it just reaches it faster. A 2026 study in the <em>Journal of the American College of Radiology</em>, covering <strong>46.4 million</strong> imaging examinations across 167 U.S. radiology practices, found <a href="https://www.sciencedirect.com/science/article/abs/pii/S1546144025007446" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">exam volume grew 31%</a> from Q1 2018 to Q1 2024 while the radiologist workforce in the same sample grew only <strong>24%</strong> — and the busiest quartile of radiologists absorbed most of that gap, reading about 31% more studies per day and working roughly 20% more clinical shifts per quarter than in 2018, as <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-staffing/imaging-volumes-continue-rising-not-all-radiologists-shouldering-same-burden" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business reported</a>.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Physicians are already describing the upstream delay as a real clinical harm worth fixing: in an <a href="https://www.ama-assn.org/press-center/ama-press-releases/ama-survey-prior-authorization-reform-pledge-falls-short-physicians" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">AMA survey released in May 2026</a>, <strong>95%</strong> of physicians said prior authorization delays access to necessary care, and <strong>26%</strong> said it had led to a serious adverse event — hospitalization, permanent injury or death. Fixing that is a genuine win. It's also, from a capacity-planning standpoint, a volume event: every order that previously waited days for approval and now clears in real time still has to be read by the same radiologist workforce that was already stretched before the bill passed.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The readiness checklist: what to fix while the window is still open
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Because the Senate hasn't voted and the bill's own history shows that House passage can stall for years, imaging centers aren't facing an overnight volume shock. They're facing a planning window — the same kind of window the 2022 version of this bill created and almost nobody used, because the bill then died in the Senate and the operational question quietly dropped off the agenda. Whether or not S. 1816 moves this time, the underlying exposure doesn't go away: it's worth closing now, while there's time to do it deliberately rather than reactively.
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left text-[14px] border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Readiness area</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">Fix it now, before the unlock</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#444]">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Turnaround baselines</td>
                      <td className="py-3">Know your current average and worst-case report turnaround times today, so a post-passage increase in volume is measurable against a real baseline, not a guess.</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Surge reporting capacity</td>
                      <td className="py-3">Line up overflow capacity — additional radiologist hours, a teleradiology partner, or AI-generated report drafts — before volume rises, not after a backlog is already visible to referrers.</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Worklist prioritization</td>
                      <td className="py-3">The bill fast-tracks approval for urgent cases; make sure those same studies are flagged for fast reporting too, so the approval-side win doesn't get erased by a flat worklist queue.</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4">Capacity modeling</td>
                      <td className="py-3">Model what a 10–20% volume increase does to turnaround with your current radiologist headcount, using the JACR growth-rate gap as a reference point, before it happens with real patients.</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Referrer expectations</td>
                      <td className="py-3">Real-time approval decisions will reset how fast referring physicians expect the whole process to move; be ready to set realistic reporting-turnaround expectations separately from approval-turnaround ones.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Prior-authorization reform and radiologist reporting capacity are two separate problems, and this bill only addresses one of them. The lever imaging centers control directly is how much of a radiologist's time goes into drafting a report versus reviewing one. AI CT reporting generates a structured, <Link to="/blog/radiology-prior-authorization-imaging-throughput/" className="text-xaid-blue-strong underline underline-offset-2">ready-to-sign report draft</Link> the moment a study lands on the worklist, with an xAID in-house radiologist reviewing every preliminary before the reading radiologist signs the final — building surge capacity into the reporting side before the Senate vote ever happens, rather than after.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What did the House pass on Medicare Advantage prior authorization?',
                    a: 'On December 2, 2026, the U.S. House of Representatives passed the Improving Seniors\' Timely Access to Care Act (H.R. 3514) by voice vote. The bipartisan bill, led by Reps. Mike Kelly, Suzan DelBene, John Joyce and Ami Bera and backed by more than 300 House cosponsors, would require Medicare Advantage plans to build a standardized electronic prior authorization system, issue real-time decisions for routinely approved services, meet set decision timeframes, and publicly report plan-level prior authorization data, with all of these requirements taking effect together for plan years beginning January 1, 2029.',
                  },
                  {
                    q: 'Has the Improving Seniors\' Timely Access to Care Act become law?',
                    a: 'Not yet. The bill still needs to pass the Senate, where a companion measure, S. 1816, has more than 70 cosponsors but had not been voted out of committee as of early December 2026. A nearly identical bill passed the House unanimously by voice vote in September 2022 and then stalled in the Senate despite 60 Senate cosponsors, so House passage alone has not historically guaranteed the bill becomes law.',
                  },
                  {
                    q: 'Why might faster prior authorization increase radiology reporting backlogs?',
                    a: 'Prior authorization reform speeds up only the payer-approval stage of an imaging order — it does not add radiologists. A 2026 study in the Journal of the American College of Radiology covering 46.4 million imaging exams across 167 facilities found exam volume grew 31% from 2018 to 2024 while the radiologist workforce in the same sample grew only 24%. If electronic, real-time approvals clear a backlog of previously delayed orders faster, that volume reaches the reading room sooner, concentrating more pressure on a reporting capacity that was already strained before the bill passed.',
                  },
                  {
                    q: 'What should imaging centers do before the Senate votes on prior authorization reform?',
                    a: 'Imaging centers, teleradiology groups and hospital radiology departments should use the time before Senate action as a planning window rather than wait for a backlog to appear: measure current turnaround-time baselines, line up surge reporting capacity, make sure urgent studies get prioritized for fast reporting as well as fast approval, and model what a 10-20% volume increase would do to existing radiologist capacity before it happens with real patients.',
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/us-house-passes-radiologist-backed-bill-cut-red-tape-medicare-advantage" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, with bill text from <a href="https://www.govinfo.gov/app/details/BILLS-119hr3514eh" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">govinfo.gov</a> and provisions/sponsor details from <a href="https://kelly.house.gov/media/press-releases/kelly-delbene-joyce-bera-applaud-us-house-passage-improving-seniors-timely" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Rep. Kelly's office</a> and <a href="https://bera.house.gov/news/press-releases/house-passes-bera-led-bipartisan-legislation-to-improve-healthcare-access-for-seniors" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Rep. Bera's office</a>. Legislative history from <a href="https://www.newswise.com/articles/seven-years-in-the-making-house-passes-improving-seniors-timely-access-to-care-act" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Newswise</a> and <a href="https://delbene.house.gov/news/documentsingle.aspx?DocumentID=3221" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Rep. DelBene's office</a>. Senate status and MGMA position via <a href="https://www.medicaleconomics.com/view/house-passes-medicare-advantage-prior-authorization-reform-physicians-press-senate" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Medical Economics</a>. Physician-burden figures from an <a href="https://www.ama-assn.org/press-center/ama-press-releases/ama-survey-prior-authorization-reform-pledge-falls-short-physicians" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">AMA survey released May 2026</a>. Imaging-volume and workforce-growth figures from a <em>Journal of the American College of Radiology</em> study, as reported by <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-staffing/imaging-volumes-continue-rising-not-all-radiologists-shouldering-same-burden" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Build reporting surge capacity before the Senate votes."
          sub="A ready-to-sign AI report draft helps a fixed radiologist workforce absorb more volume, whenever it arrives. Try it on 5 free studies."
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
              <Link to="/blog/radiology-prior-authorization-imaging-throughput/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Prior Authorization Reform and Imaging Throughput</div>
              </Link>
              <Link to="/blog/unitedhealthcare-pediatric-imaging-prior-authorization/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">UnitedHealthcare Drops Prior Auth on Pediatric Imaging</div>
              </Link>
              <Link to="/blog/ct-report-turnaround-time-benchmarks-2026/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">CT Report Turnaround Time Benchmarks 2026</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default PriorAuthorizationReformReportingCapacityChecklist;
