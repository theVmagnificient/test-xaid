import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const RadiologistTurnaroundTimePerformanceMetric = () => {
  const post = {
    title: 'Is Turnaround Time a Fair Way to Score Radiologists? A New Study Says No',
    dateIso: '2026-12-15',
    date: 'December 15, 2026',
    category: 'Operations',
    readingTime: 7,
    description: "A 52,940-exam study of two teaching hospitals found resident and fellow CT turnaround times looked 20%+ longer after adjustment — but the effect vanished under sensitivity analysis. What that means for using TAT as a performance metric.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Radiologist Turnaround Time as a Performance Metric | xAID</title>
        <meta name="description" content="A 52,940-exam study found CT turnaround time differences by training level disappeared under sensitivity analysis. Why TAT is a flawed performance metric." />
        <link rel="canonical" href="https://xaid.ai/blog/radiologist-turnaround-time-performance-metric/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Radiologist Turnaround Time as a Performance Metric | xAID" />
        <meta property="og:description" content="A 52,940-exam study found CT turnaround time differences by training level disappeared under sensitivity analysis. Why TAT is a flawed performance metric." />
        <meta property="og:url" content="https://xaid.ai/blog/radiologist-turnaround-time-performance-metric/" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Radiologist Turnaround Time as a Performance Metric | xAID" />
        <meta name="twitter:description" content="A 52,940-exam study found CT turnaround time differences by training level disappeared under sensitivity analysis. Why TAT is a flawed performance metric." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/radiologist-turnaround-time-performance-metric" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/radiologist-turnaround-time-performance-metric",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "radiologist turnaround time metric, CT reporting turnaround time, radiologist performance evaluation, resident vs attending turnaround time"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Is radiology report turnaround time a reliable way to measure radiologist performance?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Not on its own. A 2026 retrospective study of 52,940 CT exams at two Canadian teaching hospitals, published in Academic Radiology, found that raw turnaround time differences between residents, fellows, and attendings largely disappeared once researchers adjusted for exam type, urgency, clinical service, and supervision — and the adjusted effects that did appear were not consistent across sensitivity analyses. The authors concluded turnaround time should not be used as a standalone performance metric."
              }
            },
            {
              "@type": "Question",
              "name": "Did the study find residents and fellows were slower than attending radiologists?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depended on the model. Unadjusted, crude comparisons showed no significant difference. After statistical adjustment for examination and reporting characteristics, estimated turnaround time was 21.2% longer for residents (95% CI, 1.0%-45.4%) and 19.9% longer for fellows (95% CI, 2.8%-39.8%) versus attendings. But those associations were not observed in the study's sensitivity analyses, meaning the result was unstable and highly sensitive to how the model was specified."
              }
            },
            {
              "@type": "Question",
              "name": "What confounds turnaround time comparisons between radiologists?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The study's authors pointed to differences in the examinations assigned to each reader — examination type, urgency, and clinical service — plus work allocation, time of day, and supervision load. Trainees are frequently assigned more complex or teaching-value cases and read under attending supervision, both of which add time that has nothing to do with individual skill."
              }
            },
            {
              "@type": "Question",
              "name": "What should practices use instead of raw turnaround time to evaluate radiologists?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The study argues for case-mix-adjusted metrics or multiple complementary measures rather than a single raw TAT number tied to compensation or review. A parallel approach is reducing the variance TAT is trying to capture in the first place: AI-assisted drafting standardizes the time-consuming, controllable part of reporting — the first draft — so turnaround time reflects case complexity and review, not whichever reader happened to draw the harder worklist that day."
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
                Operations
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              Is turnaround time a fair way<br />
              <span className="text-white/60">to score radiologists?</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A 52,940-exam study set out to measure whether residents and fellows read CT scans slower than attendings. The honest answer it landed on: the metric itself can't tell you, because case mix and supervision load drown out training level.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '52,940', label: 'CT exams analyzed', sub: 'two Canadian teaching hospitals' },
            { stat: '21.2%', label: 'Longer RTAT, residents', sub: 'adjusted estimate (95% CI 1.0–45.4%)' },
            { stat: '19.9%', label: 'Longer RTAT, fellows', sub: 'adjusted estimate (95% CI 2.8–39.8%)' },
            { stat: '0', label: 'Effects held up', sub: 'in sensitivity analysis' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the study actually measured
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                CT report turnaround time (RTAT) is one of the most commonly tracked numbers in a radiology department — and increasingly, one of the numbers used to compare readers against each other. A retrospective cohort study out of two Canadian teaching hospitals, published in <a href="https://doi.org/10.1016/j.acra.2026.11.013" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2"><em>Academic Radiology</em></a>, set out to test a specific question: do residents and fellows actually have longer RTAT than attending radiologists, and if so, is that gap a reasonable basis for evaluating them?
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The researchers analyzed <strong>52,940 CT examinations</strong> interpreted by attending, fellow, and resident radiologists, restricting the primary cohort to reads completed within 24 hours. They then ran the comparison three ways: a crude, unadjusted comparison; a model adjusted for examination and reporting characteristics; and sensitivity analyses to check whether the adjusted result held up under different modeling choices.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                That three-pass design is the whole point of the study — and the reason the result is more useful to practice leaders than a simple "trainees are slower" headline would be.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                A result that reversed itself twice
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                In the <strong>unadjusted, crude comparison</strong>, residents and fellows did not show longer RTAT than attendings. No gap at all, on the raw numbers.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Once the researchers <strong>adjusted</strong> for examination and reporting characteristics, a gap appeared: estimated RTAT was <strong>21.2% longer for residents</strong> (95% CI, 1.0%–45.4%) and <strong>19.9% longer for fellows</strong> (95% CI, 2.8%–39.8%), compared with attendings.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Then, in <strong>sensitivity analyses</strong> — re-running the comparison under different reasonable modeling assumptions — those associations were not observed. The adjusted gap wasn't a stable finding; it moved depending on how turnaround time was defined and which exams were included. The authors' own framing: differences in reporting time "may reflect how examination assignment and RTAT definition" are handled, "rather than training level alone."
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">Analysis stage</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">Residents vs. attendings</th>
                      <th className="py-3 text-[#0D0D0D] text-sm font-medium">Fellows vs. attendings</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] text-sm font-light">Unadjusted (crude)</td>
                      <td className="py-3 pr-4 text-[#444] text-sm font-light">No significant difference</td>
                      <td className="py-3 text-[#444] text-sm font-light">No significant difference</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-[#444] text-sm font-light">Adjusted for exam/reporting factors</td>
                      <td className="py-3 pr-4 text-[#444] text-sm font-light">+21.2% RTAT (95% CI 1.0–45.4%)</td>
                      <td className="py-3 text-[#444] text-sm font-light">+19.9% RTAT (95% CI 2.8–39.8%)</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-[#444] text-sm font-light">Sensitivity analyses</td>
                      <td className="py-3 pr-4 text-[#444] text-sm font-light">Association not observed</td>
                      <td className="py-3 text-[#444] text-sm font-light">Association not observed</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Why the number moves around so much
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The study's authors pointed to the real confounders behind a reader's raw RTAT: "differences in the examinations assigned to each reader, including examination type, urgency, and clinical service, as well as work allocation, time of day, and supervision, may also influence observed RTAT."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of that is exotic. Trainees are often assigned cases with teaching value, read under an attending's supervision (which adds a review step before a report finalizes), and work different shifts than senior staff. A resident's "turnaround time" bundles the time to interpret the case, the time to discuss it with a supervisor, and whatever queue position the case landed in — only one of which has anything to do with reading skill.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                The real risk: TAT creeping into performance reviews and pay
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                This study is framed around training level, but the underlying problem generalizes to any practice using raw turnaround time to rank or compensate <em>attending</em> radiologists against each other too. If a case-mix-blind metric can manufacture a 20%+ "gap" between groups that, on more careful analysis, isn't reproducible, then comparing two attendings' average TAT — without controlling for who reads more overnight trauma, more complex oncology follow-up, or more teaching cases — carries the same risk.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                A radiologist who reads a harder worklist will look slower on a leaderboard that doesn't adjust for it — and the study shows that adjustment itself can swing the result wildly depending on modeling choices. Treating RTAT as a scorecard entry, rather than one signal among several, risks penalizing case-mix, not performance.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where AI draft-assist fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                If case complexity is the confounder the study can't fully strip out of turnaround time, the more tractable move is narrowing the part of RTAT that <em>is</em> controllable — the time spent producing the first draft of a report — rather than using a noisy, confounded metric to judge readers. AI CT reporting generates a structured, <Link to="/blog/ai-radiology-reporting-draft-then-sign/" className="text-xaid-blue-strong underline underline-offset-2">comprehensive draft</Link> from the images in minutes, with an in-house radiologist reviewing every preliminary before it reaches the reading radiologist ready-to-sign. That standardizes drafting time across complex and routine cases alike, so whatever turnaround-time variance remains is closer to true case complexity and review — a fairer baseline than comparing raw TAT across readers with different worklists.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'Is radiology report turnaround time a reliable way to measure radiologist performance?',
                    a: "Not on its own. A 2026 retrospective study of 52,940 CT exams at two Canadian teaching hospitals, published in Academic Radiology, found that raw turnaround time differences between residents, fellows, and attendings largely disappeared once researchers adjusted for exam type, urgency, clinical service, and supervision — and the adjusted effects that did appear were not consistent across sensitivity analyses. The authors concluded turnaround time should not be used as a standalone performance metric.",
                  },
                  {
                    q: 'Did the study find residents and fellows were slower than attending radiologists?',
                    a: "It depended on the model. Unadjusted, crude comparisons showed no significant difference. After statistical adjustment for examination and reporting characteristics, estimated turnaround time was 21.2% longer for residents (95% CI, 1.0%-45.4%) and 19.9% longer for fellows (95% CI, 2.8%-39.8%) versus attendings. But those associations were not observed in the study's sensitivity analyses, meaning the result was unstable and highly sensitive to how the model was specified.",
                  },
                  {
                    q: 'What confounds turnaround time comparisons between radiologists?',
                    a: "The study's authors pointed to differences in the examinations assigned to each reader — examination type, urgency, and clinical service — plus work allocation, time of day, and supervision load. Trainees are frequently assigned more complex or teaching-value cases and read under attending supervision, both of which add time that has nothing to do with individual skill.",
                  },
                  {
                    q: 'What should practices use instead of raw turnaround time to evaluate radiologists?',
                    a: "The study argues for case-mix-adjusted metrics or multiple complementary measures rather than a single raw TAT number tied to compensation or review. A parallel approach is reducing the variance TAT is trying to capture in the first place: AI-assisted drafting standardizes the time-consuming, controllable part of reporting — the first draft — so turnaround time reflects case complexity and review, not whichever reader happened to draw the harder worklist that day.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: Abdulkarim S, Nicolaou S, Li J, Singh S. "Are Differences in CT Reporting Turnaround Time Really About Training Level? A Retrospective Analysis of Two Canadian Teaching Hospitals." <em>Academic Radiology</em> (2026), <a href="https://doi.org/10.1016/j.acra.2026.11.013" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">DOI: 10.1016/j.acra.2026.11.013</a>, as reported by <a href="https://radiologybusiness.com/topics/medical-imaging/computed-tomography-ct/study-questions-use-ct-turnaround-times-evaluate-radiologist-performance" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Drafting time shouldn't be the variable you can't control"
          sub="See how AI-assisted CT reporting standardizes draft time across case types — with an in-house radiologist reviewing every preliminary before it's ready-to-sign."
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
              <Link to="/blog/ct-report-turnaround-time-benchmarks-2026/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">CT Report Turnaround Time Benchmarks 2026</div>
              </Link>
              <Link to="/blog/on-site-radiologist-ct-turnaround-time/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">On-Site Radiologists and CT Scan Turnaround Time</div>
              </Link>
              <Link to="/blog/ai-radiology-reporting-draft-then-sign/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Clinical Evidence</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">AI Radiology Reporting: What Chest X-ray Studies Show About Draft-Then-Sign</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default RadiologistTurnaroundTimePerformanceMetric;
