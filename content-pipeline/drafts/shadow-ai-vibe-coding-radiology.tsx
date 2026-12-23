import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const ShadowAiVibeCodingRadiology = () => {
  const post = {
    title: 'Shadow AI in Healthcare: Vibe Coding vs. a Validated Clinical AI Product',
    dateIso: '2026-12-23',
    date: 'December 23, 2026',
    category: 'AI Safety & Oversight',
    readingTime: 8,
    description: "Radiologists are now building AI prototypes in an afternoon with plain-language prompts — no code required. That's a different thing from a validated, change-controlled, FDA-aware clinical AI product. Here's the governance gap buyers need to understand.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>Shadow AI in Healthcare: Vibe Coding vs Clinical AI | xAID</title>
        <meta name="description" content="Shadow AI in healthcare: radiologists can vibe-code an AI prototype in an afternoon, but that is not a validated, change-controlled clinical AI product." />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Shadow AI in Healthcare: Vibe Coding vs Clinical AI | xAID" />
        <meta property="og:description" content="Shadow AI in healthcare: radiologists can vibe-code an AI prototype in an afternoon, but that is not a validated, change-controlled clinical AI product." />
        <meta property="og:url" content="https://xaid.ai/blog/shadow-ai-vibe-coding-radiology/" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shadow AI in Healthcare: Vibe Coding vs Clinical AI | xAID" />
        <meta name="twitter:description" content="Shadow AI in healthcare: radiologists can vibe-code an AI prototype in an afternoon, but that is not a validated, change-controlled clinical AI product." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <link rel="canonical" href="https://xaid.ai/blog/shadow-ai-vibe-coding-radiology/" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/shadow-ai-vibe-coding-radiology/" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/shadow-ai-vibe-coding-radiology/",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "shadow AI in healthcare, vibe coding radiology, SaMD change control, predetermined change control plan, AI vendor due diligence radiology"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is shadow AI in healthcare?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Shadow AI in healthcare refers to AI tools that clinicians build or adopt outside formal IT, security, and compliance review — for example, a radiologist using a conversational coding tool to \"vibe code\" a prototype that then gets used informally in daily work. It mirrors the older problem of \"shadow IT,\" but with the added risk that the tool may touch patient data or influence clinical judgment without ever passing through validation or change control."
              }
            },
            {
              "@type": "Question",
              "name": "Is vibe coding safe for building clinical radiology tools?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Vibe coding is well suited to rapid, non-patient-data prototypes that demonstrate an idea to an IT or informatics team. It is not a substitute for professional software engineering, clinical validation, security testing, and regulatory review. A 2026 Korean Journal of Radiology analysis found that even a careful, offline, no-patient-identifier prototype needs institutional review before any clinical use, and industry testing has found security vulnerabilities in roughly 45% of AI-generated code samples."
              }
            },
            {
              "@type": "Question",
              "name": "What is a predetermined change control plan (PCCP) and why does it matter here?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A PCCP is a plan a device manufacturer submits and gets cleared alongside an FDA marketing authorization, describing exactly how an AI model is allowed to change after clearance — what modifications are planned, how they'll be validated, and what the impact assessment looks like. The FDA finalized PCCP-specific guidance for AI-enabled device software functions in December 2024. A vibe-coded prototype has no change-control plan at all, which is the core gap between a demo and a regulated product."
              }
            },
            {
              "@type": "Question",
              "name": "Does xAID let radiologists vibe-code their own reporting tools?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. xAID's CT reporting pipeline is a validated, version-controlled product, not an ad hoc prototype — every report draft goes through the same reviewed model version, and changes to that model follow a documented process rather than an individual's one-off prompt session. An in-house radiologist reviews every preliminary, and the final report is delivered ready-to-sign."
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
                AI Safety &amp; Oversight
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              Vibe coding and shadow AI in healthcare<br />
              <span className="text-white/60">what an afternoon prototype can't prove</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A radiologist with no coding background can now describe an idea in plain language and have a working prototype running within hours. That's a genuine shift in who gets to build. It is not the same thing as a validated, change-controlled, FDA-aware clinical AI product — and conflating the two is how "shadow AI" ends up touching patient care.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '~4 hrs', label: 'To vibe-code a radiology prototype', sub: 'per published case reports' },
            { stat: '45%', label: 'AI-generated code samples with flaws', sub: 'Veracode 2025 benchmark' },
            { stat: '175', label: 'Exposed records in vibe-coded apps', sub: 'across 1,400+ apps reviewed' },
            { stat: '1,600+', label: 'FDA-authorized AI devices', sub: 'as of Sept 2026 — none built this way' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What "vibe coding" actually is
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                "Vibe coding" describes building software by describing what you want in plain language and letting an AI coding tool generate the code, rather than writing it yourself. At RSNA 2026, Walter Wiggins, MD, PhD, director of clinical AI at Mosaic Clinical Technologies, put it simply to <a href="https://radiologybusiness.com/topics/artificial-intelligence/vibe-coding-offers-radiologists-faster-way-prototype-ai-tools-without-programming-experience" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Radiology Business</a>: "Practically, it amounts to asking an AI tool to help you generate code... You can just describe in plain language what it is that you want the tool to achieve, and then it executes."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                RSNA ran its first <a href="https://www.rsna.org/artificial-intelligence/at-the-meeting/vibe-coding-hackathon" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">vibe coding hackathon</a> at the 2026 annual meeting (Nov. 29–Dec. 2), sponsored by Microsoft and AWS and open to radiologists, trainees, and informaticists with no programming background required. Separately, a team at the University of Texas Medical Branch — including an MD-PhD student with no formal software training — placed among 50 winners out of 4,096 entries in a Google DeepMind Kaggle hackathon with VibeRad, a DICOM viewer and AI teaching tool. One team member described the shift plainly to <a href="https://www.utmb.edu/news/article/utmb-news/2026/06/26/utmb-ai-innovators-win-international-hackathon-with-radiology-viewer-and-teaching-tool" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">UTMB News</a>: "An idea that once would have required a team, a budget, and months of development can now become a rough educational prototype in an afternoon."
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                A separate case series published in the <em>Journal of the American College of Radiology</em> documents the same pattern in daily practice: a non-developer radiologist at University Hospitals Cleveland Medical Center used Claude Code and ChatGPT Codex to build five local radiology tools, with one functional prototype produced in roughly four hours (<a href="https://doi.org/10.1016/j.jacr.2026.04.008" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">doi.org/10.1016/j.jacr.2026.04.008</a>). The authors call this the rise of the "radiologist-developer" — a real and fast-growing phenomenon, not a hypothetical one.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where "prototype" quietly becomes "shadow AI"
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                None of this is inherently reckless. A 2026 <em>Korean Journal of Radiology</em> analysis — titled, pointedly, "Is Vibe Coding a 'Fire of Prometheus' for Non-Developer Clinicians, Especially Clinical Radiologists?" (<a href="https://doi.org/10.3348/kjr.2026.0914" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">doi.org/10.3348/kjr.2026.0914</a>) — describes a radiologist who built a PI-RADS prostate MRI reporting tool in about four hours using Claude Opus. The tool was deliberately designed to reduce risk by design rather than by code inspection: it runs as a single offline HTML file, needs no network access, and accepts only imaging measurements — no patient identifiers.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                That example is the responsible end of the spectrum. The risk the same paper flags is what happens when a tool isn't built that carefully, or migrates from "a radiologist's side project" into something colleagues start relying on informally — without peer review, without institutional security sign-off, and without anyone tracking which version is in use. The authors name four recurring failure modes: an illusion of competence (a tool that looks functional while its internal logic is flawed), data-security and patient-privacy gaps that a non-developer can't meaningfully inspect, absent peer review of the tool's assumptions, and uncoordinated proliferation once several clinicians each build their own version of the same thing.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                This is the healthcare-specific version of "shadow IT": tools adopted outside the channels — procurement, security review, change control — that exist precisely to catch these problems before they touch a patient record. Independent security research gives a sense of scale. Veracode's 2025 GenAI Code Security Report tested AI-generated code across 80 tasks and more than 100 models and found security vulnerabilities in roughly <strong>45%</strong> of samples (<a href="https://www.veracode.com/blog/genai-code-security-report/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Veracode</a>). A separate review of more than 1,400 publicly deployed vibe-coded applications — cited in the <em>Korean Journal of Radiology</em> paper as a cautionary data point — found over 34,000 vulnerabilities, more than 400 exposed secrets, and <strong>175</strong> instances of exposed personal data, including medical records, across the apps it scanned (<a href="https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">Escape.tech</a>). None of those apps were built by radiologists specifically — but the tooling, and the failure modes, are the same ones now reaching clinical workflows.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Prototype vs. deployable clinical product
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                A November 2026 perspective in <em>NEJM AI</em>, "Vibe Coding versus Clinical Reality" (<a href="https://doi.org/10.1056/AIp2600342" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">doi.org/10.1056/AIp2600342</a>), makes the distinction explicit. The author points to a full-time interventional cardiologist who placed third in a global coding competition in February 2026 with a patient-support application — proof that a domain expert who can describe a problem precisely no longer needs a traditional engineering background to produce working software. But the piece is just as direct about the limit: "Although AI tools have dramatically lowered the barrier to building a prototype, turning a working demo into a safe, regulated product ready for clinical use still very much requires engineers, security specialists, and regulatory expertise" — citing FDA guidance on AI-enabled devices and the data-protection obligations of HIPAA and GDPR as requirements no amount of vibe coding can substitute for.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The regulatory gap is concrete, not abstract. The FDA has authorized more than <strong>1,600</strong> AI-enabled medical devices for marketing as of September 2026 (<a href="https://www.fda.gov/medical-devices/digital-health-center-excellence/artificial-intelligence-enabled-medical-devices" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">FDA</a>). Every one of them went through a clearance process that a weekend prototype never touches — including, for a growing share of radiology AI, a <Link to="/blog/fda-ai-guidance-priorities-2027/" className="text-xaid-blue-strong underline underline-offset-2">predetermined change control plan (PCCP)</Link>, finalized by FDA guidance in December 2024, that specifies exactly how the manufacturer is allowed to modify the model after clearance, how each modification will be validated, and what its impact will be assessed against. A vibe-coded tool has none of that. There is no documented modification protocol, no impact assessment, and often no record of which prompt or model version produced the logic currently running. If the underlying LLM is quietly updated — which happens on a schedule the clinician-developer doesn't control — the tool's behavior can shift with it, invisibly.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                xAID has covered this change-control gap concretely before: a 2026 FDA warning letter to a device maker over <Link to="/blog/software-as-a-medical-device-warning-letter-case-study/" className="text-xaid-blue-strong underline underline-offset-2">unapproved software and AI changes</Link> is a real-world case study in what happens when modifications to a clinical algorithm outrun what was cleared. A vibe-coded prototype isn't cleared at all — so it isn't a question of whether a modification exceeds the plan; there is no plan.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Prototype, product: a side-by-side comparison
              </h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">Dimension</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3 pr-4">Vibe-coded prototype</th>
                      <th className="text-[#0D0D0D] text-sm font-medium py-3">Deployable clinical AI product</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Validation', 'Demonstrated on a handful of informal test cases, by the builder', 'Validated against defined clinical performance metrics before and after release'],
                      ['Change control', 'None — the next prompt session can silently change behavior', 'A documented PCCP or equivalent process governs every modification'],
                      ['Security review', 'Typically none; code often unreviewed by a security specialist', 'IT security testing and institutional review before go-live'],
                      ['Patient data handling', 'Ad hoc; depends on the individual builder\'s judgment', 'Governed by HIPAA/GDPR-compliant architecture and audit trails'],
                      ['Regulatory status', 'Not a medical device; not reviewed by FDA or any regulator', 'FDA-authorized (or in a defined regulatory pathway) as SaMD'],
                      ['Accountability if wrong', 'Unclear — no vendor, no contract, no liability framework', 'Clear chain: vendor, institution, and reviewing radiologist'],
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

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What imaging centers and practices should actually do
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                Banning experimentation isn't realistic, and the <em>Korean Journal of Radiology</em> authors don't recommend it — they recommend governing it. Seoul National University Bundang Hospital's response is one concrete model: a "Vibe Lab" launched in May 2026 that brings 28 faculty across 15 specialties together monthly with a technical advisor present during hands-on sessions, requires institutional privacy and security review before any patient-data tool is used clinically, and is building a shared library of vetted templates rather than letting each clinician reinvent the same tool in isolation.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                For a practice or imaging center evaluating whether a radiologist's side project — or a vendor's demo — is ready for anything beyond a conference room, three questions do most of the work:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Is there a change-control plan, or just a prompt history?',
                    desc: 'Ask who approves a change to the tool\'s logic, how it gets validated, and whether that process is documented anywhere a compliance officer could review it later.',
                  },
                  {
                    title: 'Does patient data ever touch the tool — and how is that governed?',
                    desc: 'An offline tool that only accepts de-identified measurements is a materially different risk than one connected to a PACS or EHR. Treat any tool touching real patient data as needing the same scrutiny as a vendor contract, not a personal utility.',
                  },
                  {
                    title: 'Who is accountable if the output is wrong?',
                    desc: 'A cleared AI device comes with a manufacturer, a liability framework, and a reviewing radiologist in the loop. A vibe-coded tool typically has none of that chain — which is fine for a prototype shown to an IT team, and not fine for something used on live cases.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                These same questions apply to vendor evaluation more broadly — see xAID's prior coverage on <Link to="/blog/ai-credentialing-privileging-radiology/" className="text-xaid-blue-strong underline underline-offset-2">model-specific AI credentialing</Link> and on separating <Link to="/blog/misleading-imaging-claims-ai-vendor-marketing/" className="text-xaid-blue-strong underline underline-offset-2">defensible accuracy claims from marketing hype</Link>. A vibe-coded prototype simply moves the same due-diligence gap one step earlier — before there's even a vendor to evaluate.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where xAID fits
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Radiologist-built prototypes are a healthy signal — they surface real workflow problems faster than any vendor roadmap meeting. But a CT reporting tool that's actually used on live studies needs to be the opposite of an afternoon side project: a fixed, version-controlled model behind every report, documented change management rather than a chat history, and a defined review step before a draft ever reaches a chart. xAID's foundation-model pipeline is built that way — every preliminary is reviewed by an in-house radiologist and delivered ready-to-sign, with the model version and process controlled centrally rather than per-user. "Built in an afternoon" is a reasonable bar for a prototype. It is not the bar for anything that touches a patient's report.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is shadow AI in healthcare?',
                    a: 'Shadow AI in healthcare refers to AI tools that clinicians build or adopt outside formal IT, security, and compliance review — for example, a radiologist using a conversational coding tool to "vibe code" a prototype that then gets used informally in daily work. It mirrors the older problem of "shadow IT," but with the added risk that the tool may touch patient data or influence clinical judgment without ever passing through validation or change control.',
                  },
                  {
                    q: 'Is vibe coding safe for building clinical radiology tools?',
                    a: 'Vibe coding is well suited to rapid, non-patient-data prototypes that demonstrate an idea to an IT or informatics team. It is not a substitute for professional software engineering, clinical validation, security testing, and regulatory review. A 2026 Korean Journal of Radiology analysis found that even a careful, offline, no-patient-identifier prototype needs institutional review before any clinical use, and industry testing has found security vulnerabilities in roughly 45% of AI-generated code samples.',
                  },
                  {
                    q: 'What is a predetermined change control plan (PCCP) and why does it matter here?',
                    a: "A PCCP is a plan a device manufacturer submits and gets cleared alongside an FDA marketing authorization, describing exactly how an AI model is allowed to change after clearance — what modifications are planned, how they'll be validated, and what the impact assessment looks like. The FDA finalized PCCP-specific guidance for AI-enabled device software functions in December 2024. A vibe-coded prototype has no change-control plan at all, which is the core gap between a demo and a regulated product.",
                  },
                  {
                    q: 'Does xAID let radiologists vibe-code their own reporting tools?',
                    a: "No. xAID's CT reporting pipeline is a validated, version-controlled product, not an ad hoc prototype — every report draft goes through the same reviewed model version, and changes to that model follow a documented process rather than an individual's one-off prompt session. An in-house radiologist reviews every preliminary, and the final report is delivered ready-to-sign.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: <a href="https://radiologybusiness.com/topics/artificial-intelligence/vibe-coding-offers-radiologists-faster-way-prototype-ai-tools-without-programming-experience" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>, "Vibe coding offers radiologists a faster way to prototype AI tools without programming experience"; <a href="https://www.rsna.org/artificial-intelligence/at-the-meeting/vibe-coding-hackathon" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">RSNA Vibe Coding Hackathon</a>; <a href="https://www.utmb.edu/news/article/utmb-news/2026/06/26/utmb-ai-innovators-win-international-hackathon-with-radiology-viewer-and-teaching-tool" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">UTMB News</a>; Bera K, et al., "Vibe Coding in Radiology," <em>Journal of the American College of Radiology</em> (2026), <a href="https://doi.org/10.1016/j.jacr.2026.04.008" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1016/j.jacr.2026.04.008</a>; "Is Vibe Coding a 'Fire of Prometheus' for Non-Developer Clinicians, Especially Clinical Radiologists?," <em>Korean Journal of Radiology</em> (2026), <a href="https://doi.org/10.3348/kjr.2026.0914" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.3348/kjr.2026.0914</a>; Nedoszytko M, "Vibe Coding versus Clinical Reality," <em>NEJM AI</em> (2026), <a href="https://doi.org/10.1056/AIp2600342" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">doi.org/10.1056/AIp2600342</a>; <a href="https://www.veracode.com/blog/genai-code-security-report/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Veracode 2025 GenAI Code Security Report</a>; <a href="https://escape.tech/blog/methodology-how-we-discovered-vulnerabilities-apps-built-with-vibe-coding/" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Escape.tech, "The State of Security of Vibe Coded Apps"</a>; <a href="https://www.fda.gov/medical-devices/digital-health-center-excellence/artificial-intelligence-enabled-medical-devices" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">FDA AI-Enabled Medical Devices list</a>; <a href="https://www.fda.gov/medical-devices/cdrh-new-news-and-updates/webinar-final-guidance-marketing-submission-recommendations-predetermined-change-control-plan" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">FDA final guidance on PCCPs</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Prototypes surface the problem. xAID is built for the report."
          sub="A validated, version-controlled CT reporting pipeline — radiologist-reviewed on every preliminary, ready-to-sign on delivery. Try it on 5 free studies."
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
              <Link to="/blog/software-as-a-medical-device-warning-letter-case-study/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Regulatory &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">What an FDA Warning Letter Teaches About SaMD Change Control</div>
              </Link>
              <Link to="/blog/ai-credentialing-privileging-radiology/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">AI Credentialing in Radiology: Why Models Need Privileging</div>
              </Link>
              <Link to="/blog/misleading-imaging-claims-ai-vendor-marketing/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">AI Ethics &amp; Trust</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Misleading Imaging Claims: What It Means for AI Vendor Marketing</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default ShadowAiVibeCodingRadiology;
