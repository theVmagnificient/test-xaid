import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const RadiologyAdvocacyPolicy2027 = () => {
  const post = {
    title: "RSNA's 2027 Advocacy Push: A Buyer's Brief | xAID",
    dateIso: '2026-12-02',
    date: 'December 2, 2026',
    category: 'Policy & Advocacy',
    readingTime: 7,
    description: "RSNA is ramping up federal advocacy on workforce, research funding and AI policy for 2027. Here's what the agenda signals for imaging capacity planning.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>{post.title}</title>
        <meta name="description" content={post.description} />
        <link rel="canonical" href="https://xaid.ai/blog/radiology-advocacy-policy-2027/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content="https://xaid.ai/blog/radiology-advocacy-policy-2027" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/radiology-advocacy-policy-2027" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "RSNA's 2027 advocacy agenda: a buyer's brief for imaging capacity planning",
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/radiology-advocacy-policy-2027",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "radiology advocacy policy 2027, RSNA government relations, radiology workforce shortage, imaging research funding, radiology AI policy"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is RSNA's Government Relations Committee and what does it focus on?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "RSNA's Government Relations Committee engages federal policymakers on three areas: workforce shortages, imaging research funding, and responsible use of AI in medical imaging. As of late 2026, the committee had submitted 21 written advocacy responses and engaged eight federal entities, including the White House, Congress, the FDA and CMS. It deliberately stays out of reimbursement and other economic issues, which it leaves to the American College of Radiology."
              }
            },
            {
              "@type": "Question",
              "name": "How is RSNA's advocacy different from the ACR's?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "RSNA's Government Relations Committee chair, Alex Towbin, MD, has said RSNA is not trying to compete with or replace the ACR on Capitol Hill. RSNA focuses on workforce, research funding and AI policy, while the ACR continues to lead on reimbursement, fee schedules and other economic advocacy for radiology."
              }
            },
            {
              "@type": "Question",
              "name": "What workforce risk is RSNA warning imaging groups about heading into 2027?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "RSNA and other radiology societies have flagged a proposed federal rule eliminating the 60-day visa grace period for H-1B workers, which could disrupt the pipeline of international medical graduates — who make up roughly a quarter of U.S. diagnostic radiologists and are relied on at nearly twice the rate in rural counties. That compounds a broader physician shortage some projections put as high as 86,000 within a decade."
              }
            },
            {
              "@type": "Question",
              "name": "What does RSNA's AI policy work signal for imaging-AI buyers in 2027?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "RSNA's board has approved a policy brief for federal lawmakers on keeping clinical AI safe and effective, with future briefs planned on interoperability and AI explainability. For imaging centers and teleradiology groups evaluating AI vendors ahead of 2027, that signals procurement criteria built around explainability, auditability and radiologist review are likely to matter more, not less, as policy catches up with adoption."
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
                Policy &amp; Advocacy
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              RSNA is lobbying harder in Washington.<br />
              <span className="text-white/60">Here's what its 2027 agenda signals for imaging buyers</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              At RSNA 2026 in Chicago, the Society's Government Relations Committee laid out why it's stepping up federal advocacy: workforce shortages, research-funding threats and AI policy. None of that is abstract for anyone planning 2027 reporting capacity.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '21', label: 'Written advocacy responses filed', sub: "by RSNA's Government Relations Committee" },
            { stat: '8', label: 'Federal entities engaged', sub: 'incl. the White House, Congress, FDA, CMS' },
            { stat: '~25%', label: 'Of US diagnostic radiologists', sub: 'are international medical graduates' },
            { stat: '86,000', label: 'Projected US physician shortage', sub: 'within a decade, at the high end' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What RSNA actually said in Chicago
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On Nov. 30, during RSNA's 2026 annual meeting, leaders from the Society's Government Relations Committee held a candid session about why federal advocacy has become a bigger part of RSNA's mission, as <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/rsna-increases-federal-lobbying-efforts-amid-threats-specialty" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reported by Radiology Business</a>. Committee chair Alex Towbin, MD, named three concerns "swirling around the RSNA landscape": workforce shortages, cuts to radiology research funding, and ensuring AI is used responsibly in medical imaging.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                "But the government can come in and stop all those things at any moment," Towbin told attendees. "We've seen that happen, or threats of that happening, throughout the past two years." He pointed to newly imposed restrictions on federal research grants, immigrant visas and artificial intelligence as recent examples. Since RSNA's Government Relations Committee ramped up its work, it has submitted 21 written advocacy responses and connected with eight federal entities — among them the White House, Congress, the FDA and the Centers for Medicare &amp; Medicaid Services.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                RSNA isn't trying to out-lobby the ACR — and that split matters for how you read the signal
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Towbin was explicit that RSNA isn't competing with the American College of Radiology on Capitol Hill. "The ACR has considerable experience and does a fantastic job advocating on behalf of radiology," he said. "Their work on artificial intelligence has been incredibly impactful over the past several years and the economic work, for decades. RSNA is not trying to be in the same lane as the ACR." RSNA will stick to workforce, research funding and AI; reimbursement and other economic matters stay the ACR's territory.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That division is useful for anyone trying to parse radiology policy news without reading every release from every society. Here's the rough map:
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b-2 border-[#0D0D0D]/10">
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Policy area</th>
                      <th className="py-3 pr-4 font-medium text-[#0D0D0D]">Who's leading it</th>
                      <th className="py-3 font-medium text-[#0D0D0D]">What's at stake for 2027 planning</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-[#0D0D0D]/10">
                      <td className="py-3 pr-4 text-[#444] font-light">Workforce &amp; training pipeline</td>
                      <td className="py-3 pr-4 text-[#444] font-light">RSNA (with ASNR, ACR and others on specific rules)</td>
                      <td className="py-3 text-[#444] font-light">Reading-capacity risk if visa and training rules tighten</td>
                    </tr>
                    <tr className="border-b border-[#0D0D0D]/10">
                      <td className="py-3 pr-4 text-[#444] font-light">Imaging research funding (NIH, grant rules)</td>
                      <td className="py-3 pr-4 text-[#444] font-light">RSNA, with the Academy for Radiology &amp; Biomedical Imaging Research</td>
                      <td className="py-3 text-[#444] font-light">Pace and concentration of new validated AI/imaging evidence</td>
                    </tr>
                    <tr className="border-b border-[#0D0D0D]/10">
                      <td className="py-3 pr-4 text-[#444] font-light">AI policy &amp; safety framework</td>
                      <td className="py-3 pr-4 text-[#444] font-light">RSNA and ACR, both active</td>
                      <td className="py-3 text-[#444] font-light">Procurement criteria (explainability, oversight) likely to firm up</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-[#444] font-light">Reimbursement &amp; fee schedule economics</td>
                      <td className="py-3 pr-4 text-[#444] font-light">ACR (RSNA's committee stays out of this lane)</td>
                      <td className="py-3 text-[#444] font-light">Not this agenda — watch ACR and CMS rulemaking instead</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Signal 1: the workforce math gets tighter before it gets better
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                One of the "threats throughout the past two years" Towbin referenced is a proposed Department of Homeland Security rule that would eliminate the discretionary 60-day grace period H-1B visa holders currently get after their employment ends, as <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/federal-rule-will-worsen-workforce-shortages-radiology-groups-warn" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">reported by Radiology Business</a>. The American Society of Neuroradiology, the ACR and more than 30 other healthcare organizations warned Homeland Security on Nov. 10 that losing the grace period would "disrupt the physician training pipeline, hinder recruitment and retention, and jeopardize continuity of patient care."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The numbers behind that warning are specific: international medical graduates account for nearly 25% of diagnostic radiologists in the US, and rural counties rely on them at nearly twice the rate of urban counterparts. That sits on top of a broader US physician shortage projected as high as 86,000 within the next decade — against a backdrop of growing imaging demand from an aging population. For any group planning 2027 reporting capacity, this is a reminder that the supply side of radiologist hours is a policy variable, not just a hiring-market one. A reporting-capacity plan that assumes the visa and training-pipeline environment stays static is making a bet on something RSNA itself says it can't guarantee.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Signal 2: research-funding turbulence changes how fast new evidence arrives
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                RSNA has been explicit that federal research funding is one of its top three priorities. In written testimony to the House Appropriations Committee's Labor-HHS subcommittee, RSNA <a href="https://www.rsna.org/news/2025/june/government-relations-update-advocacy" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">stated it "strongly support[s] at least $51.3 billion for the National Institutes of Health (NIH) for fiscal year (FY) 2026, which would represent a $4.2 billion, or 9.0%, increase"</a> over FY 2025 — a position taken because the FY 2026 budget proposal on the table at the time would have cut NIH to $27.9 billion, a level not seen since 2003, and because independent analysis found the agency had already awarded at least $3.5 billion less than the prior year.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Separately, a proposed Office of Management and Budget rule rewriting the regulations governing federal grants and cooperative agreements drew sharp pushback from imaging researchers. "This proposed action by the OMB will kill my research," <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/disaster-research-concern-among-radiologists-over-new-federal-rule-regulating-grantmaking" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">University of Michigan radiologist Jonathan Rubin, MD, PhD, wrote</a> in comments submitted to OMB; the 400-page proposal had drawn more than 5,000 public comments by early June.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                None of that stops imaging AI research — but it changes its shape. Slower, more constrained, more concentrated federal funding tends to favor large academic centers that can absorb compliance overhead, and it stretches out the timeline for independent, peer-reviewed validation of new tools. The practical takeaway for anyone evaluating an AI reporting vendor heading into 2027: weight evidence that already exists — published, reproducible performance data — more heavily than a vendor's roadmap of "forthcoming" trial results, and ask directly how dependent that roadmap is on federal research funding that RSNA itself describes as under pressure.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Signal 3: an AI "safe and effective" framework is taking shape — before the rules do
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                RSNA's board has already approved a new policy brief for federal lawmakers exploring how to keep clinical AI safe and effective, according to committee member Melissa Davis, MD, MBA, speaking at the same Chicago session. Future briefs are planned on interoperability and AI explainability — meaning RSNA is building out a standing reference document ahead of, not in reaction to, specific legislation. The Society has already put this kind of input in front of regulators once: it submitted <Link to="/blog/fda-ai-regulation-radiology-societies/" className="text-xaid-blue-strong underline underline-offset-2">formal feedback to the FDA</Link> on how generative AI in healthcare should be regulated.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Radiology also has an unusual amount of direct access to the agencies writing these rules right now. Thomas Keane, MD, MBA, is the National Coordinator for Health IT; Rick Abramson, MD, directs the FDA's Digital Health Center of Excellence; and breast radiologist Nicole Saphier, MD, has been nominated as the next US surgeon general and is awaiting Senate confirmation. "This type of radiology participation in government is unprecedented," Towbin told attendees. "And while they can't show us favor, they understand our issues in a way that other specialty physicians don't."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                For imaging centers and teleradiology groups shaping 2027 vendor shortlists, the direction of travel is clear even before any rule is finalized: explainability, auditability and documented human oversight are moving from "nice to have" to the vocabulary regulators and professional societies are standardizing around. Procurement checklists built now around those criteria are less likely to need a rewrite once policy catches up.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                The model RSNA is signaling — AI that assists under documented, explainable human oversight rather than one that operates autonomously — is the model xAID is built on: structured, <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="text-xaid-blue-strong underline underline-offset-2">foundation-model report drafts</Link> delivered ready-to-sign, with xAID's in-house radiologist reviewing every preliminary before it reaches the client's reading radiologist. Centers that build 2027 capacity plans around that posture aren't just buying throughput; they're buying a workflow that already maps onto where federal AI policy is heading.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: "What is RSNA's Government Relations Committee and what does it focus on?",
                    a: "RSNA's Government Relations Committee engages federal policymakers on three areas: workforce shortages, imaging research funding, and responsible use of AI in medical imaging. As of late 2026, the committee had submitted 21 written advocacy responses and engaged eight federal entities, including the White House, Congress, the FDA and CMS. It deliberately stays out of reimbursement and other economic issues, which it leaves to the American College of Radiology.",
                  },
                  {
                    q: "How is RSNA's advocacy different from the ACR's?",
                    a: "RSNA's Government Relations Committee chair, Alex Towbin, MD, has said RSNA is not trying to compete with or replace the ACR on Capitol Hill. RSNA focuses on workforce, research funding and AI policy, while the ACR continues to lead on reimbursement, fee schedules and other economic advocacy for radiology.",
                  },
                  {
                    q: 'What workforce risk is RSNA warning imaging groups about heading into 2027?',
                    a: 'RSNA and other radiology societies have flagged a proposed federal rule eliminating the 60-day visa grace period for H-1B workers, which could disrupt the pipeline of international medical graduates — who make up roughly a quarter of U.S. diagnostic radiologists and are relied on at nearly twice the rate in rural counties. That compounds a broader physician shortage some projections put as high as 86,000 within a decade.',
                  },
                  {
                    q: 'What does RSNA\'s AI policy work signal for imaging-AI buyers in 2027?',
                    a: "RSNA's board has approved a policy brief for federal lawmakers on keeping clinical AI safe and effective, with future briefs planned on interoperability and AI explainability. For imaging centers and teleradiology groups evaluating AI vendors ahead of 2027, that signals procurement criteria built around explainability, auditability and radiologist review are likely to matter more, not less, as policy catches up with adoption.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/rsna-increases-federal-lobbying-efforts-amid-threats-specialty" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a> (RSNA 2026 Government Relations Committee session, Nov. 30, 2026); <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/federal-rule-will-worsen-workforce-shortages-radiology-groups-warn" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business on the H-1B grace-period rule</a>; <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/disaster-research-concern-among-radiologists-over-new-federal-rule-regulating-grantmaking" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business on the OMB grantmaking rule</a>; and <a href="https://www.rsna.org/news/2025/june/government-relations-update-advocacy" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">RSNA's own government relations update</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Build 2027 capacity around a workflow policy already favors"
          sub="Structured, radiologist-reviewed report drafts — ready-to-sign, not autonomous. See how xAID's foundation-model reporting works on 5 free studies."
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
              <Link to="/blog/fda-ai-regulation-radiology-societies/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">AI Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">What RSNA Told the FDA About Regulating Generative AI</div>
              </Link>
              <Link to="/blog/foundation-models-vs-narrow-ai-radiology/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">AI Technology</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Foundation Models vs Narrow AI in Radiology</div>
              </Link>
              <Link to="/blog/teleradiology-companies-policy-watchlist/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Teleradiology Just Got Its Own Lobby: A Policy Watch-List</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default RadiologyAdvocacyPolicy2027;
