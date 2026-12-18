import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import BlogCTA from '@/components/BlogCTA';
import KeyStats from '@/components/KeyStats';

const HipaaCorrectiveActionPlanRadiology = () => {
  const post = {
    title: 'What a HIPAA Corrective Action Plan Actually Requires: A $185,000 Radiology Case Study',
    dateIso: '2026-12-18',
    date: 'December 18, 2026',
    category: 'Compliance',
    readingTime: 8,
    description: "A Kentucky radiology practice just agreed to pay $185,000 and submit to two years of OCR monitoring after a ransomware breach. Here's exactly what its corrective action plan requires — and how AI-reporting vendor contracts can pre-empt the same deficiencies.",
  };

  return (
    <>
      <Helmet defer={false}>
        <title>What a HIPAA Corrective Action Plan Requires | xAID</title>
        <meta name="description" content="OCR fined a Kentucky radiology practice $185,000 and imposed a 2-year corrective action plan after a ransomware breach. Here's what a CAP actually requires." />
        <link rel="canonical" href="https://xaid.ai/blog/hipaa-corrective-action-plan-radiology/" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content="What a HIPAA Corrective Action Plan Requires | xAID" />
        <meta property="og:description" content="OCR fined a Kentucky radiology practice $185,000 and imposed a 2-year corrective action plan after a ransomware breach. Here's what a CAP actually requires." />
        <meta property="og:url" content="https://xaid.ai/blog/hipaa-corrective-action-plan-radiology" />
        <meta property="og:image" content="https://xaid.ai/og-image.png" />
        <meta property="og:site_name" content="xAID" />
        <meta property="article:published_time" content={post.dateIso} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="What a HIPAA Corrective Action Plan Requires | xAID" />
        <meta name="twitter:description" content="OCR fined a Kentucky radiology practice $185,000 and imposed a 2-year corrective action plan after a ransomware breach. Here's what a CAP actually requires." />
        <meta name="twitter:image" content="https://xaid.ai/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://xaid.ai/" },
            { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://xaid.ai/blog" },
            { "@type": "ListItem", "position": 3, "name": post.title, "item": "https://xaid.ai/blog/hipaa-corrective-action-plan-radiology" }
          ]
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.description,
          "datePublished": post.dateIso,
          "dateModified": post.dateIso,
          "url": "https://xaid.ai/blog/hipaa-corrective-action-plan-radiology",
          "image": "https://xaid.ai/og-image.png",
          "author": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "publisher": { "@type": "Organization", "name": "xAID", "url": "https://xaid.ai" },
          "keywords": "HIPAA corrective action plan radiology, OCR corrective action plan, HIPAA Security Rule risk analysis, HIPAA ransomware settlement, radiology HIPAA compliance"
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is a HIPAA corrective action plan?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A corrective action plan (CAP) is a binding set of remediation steps that the HHS Office for Civil Rights (OCR) attaches to a resolution agreement after finding a HIPAA violation. It typically requires the organization to conduct a risk analysis, build or revise a risk management plan, update its privacy and security policies, retrain its workforce, and report progress to OCR annually — usually for one to two years, with OCR able to seek civil money penalties if the organization breaches the plan."
              }
            },
            {
              "@type": "Question",
              "name": "What did OCR find wrong with Central Kentucky Radiology?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "OCR's investigation, opened after a ransomware attack exposed the protected health information of 166,953 people, found that Central Kentucky Radiology failed to conduct an accurate and thorough risk analysis of the risks and vulnerabilities to its electronic protected health information, as required by the HIPAA Security Rule's risk analysis provision (45 C.F.R. § 164.308(a)(1)(ii)(A)). The practice agreed to pay $185,000 and accept a two-year corrective action plan, without admitting liability."
              }
            },
            {
              "@type": "Question",
              "name": "What does a HIPAA corrective action plan actually require a radiology practice to do?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "In the Central Kentucky Radiology case, the plan requires: an annual, documented risk analysis and risk management plan; privacy, security, and breach notification policies reviewed and revised against that analysis; those policies distributed to every workforce member with a signed certification before any workforce member gets ePHI access; HIPAA training within 60 days of the effective date and annually after that, also gated by a signed certification; written reports to OCR within 30 days of any policy violation by a workforce member; annual compliance attestations signed by an owner or officer; and six years of document retention, all supervised by OCR for the two-year compliance term."
              }
            },
            {
              "@type": "Question",
              "name": "How can AI-reporting vendor contracts help prevent the deficiencies OCR cited?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A signed Business Associate Agreement, vendor-side audit logging of every access to a study or report, role-based access controls, and documented encryption in transit and at rest give a practice the technical and administrative evidence a risk analysis is supposed to produce — and the exact artifacts OCR's investigators ask for. They don't replace a practice's own risk analysis, but a vendor that can hand over this documentation on request removes one of the most common gaps OCR cites: an entity that can't show it actually assessed where its ePHI lives and who touches it."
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
                Compliance
              </span>
              <span className="text-white/60 text-sm">{post.date}</span>
              <span className="text-white/60 text-sm">{`${post.readingTime} min read`}</span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-white leading-[1.3] mb-6">
              What a HIPAA corrective action plan actually requires<br />
              <span className="text-white/60">A $185,000 radiology case study</span>
            </h1>
            <p className="text-white/60 text-lg font-light leading-[1.65]">
              A Kentucky radiology practice just signed a two-year federal compliance plan after a ransomware breach exposed nearly 167,000 patients' records. The settlement document spells out, line by line, what OCR expects an imaging practice to fix — and it reads like a checklist for what to get right before an attacker ever gets in.
            </p>
          </div>
        </section>

        {/* Key stats */}
        <KeyStats
          items={[
            { stat: '$185,000', label: 'Settlement paid to OCR', sub: 'plus a 2-year corrective action plan' },
            { stat: '166,953', label: 'Patients’ records exposed', sub: 'names, SSNs, imaging and reports' },
            { stat: '2 years', label: 'Compliance term', sub: 'with annual reports to OCR' },
            { stat: '24th', label: 'OCR ransomware settlement', sub: '15th under its Risk Analysis Initiative' },
          ]}
        />

        {/* Article body */}
        <article className="section-padding bg-[#EBEBEB]">
          <div className="container-xaid">
            <div className="bg-white rounded-2xl p-8 md:p-16 max-w-3xl mx-auto">

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What happened at Central Kentucky Radiology
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                On December 17, 2026, the HHS Office for Civil Rights (<a href="https://www.hhs.gov/press-room/hhs-ocr-settles-ransomware-investigation-of-central-kentucky-radiology-pllc.html" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">OCR announced a settlement</a>) with Central Kentucky Radiology, PLLC (CKR), a practice that provides hospital staffing and image interpretation for medical centers and physicians' offices across Kentucky. Ransomware had been deployed in CKR's environment between October 16–18, 2024; CKR discovered the network disruption on October 18 and later determined that an unauthorized actor had accessed and copied files from its systems. CKR filed its breach report with OCR on June 13, 2025 — about eight months after discovery.
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                The exposure was broad: names, addresses, dates of birth, Social Security numbers, health insurance information, and clinical information including radiology imaging and reports for <strong>166,953 individuals</strong>. OCR opened an investigation after being notified and, per the <a href="https://www.hhs.gov/sites/default/files/racap-central-kentucky-radiology-ocr-test.pdf" target="_blank" rel="noopener noreferrer" className="text-xaid-blue-strong underline underline-offset-2">resolution agreement</a>, found a single core violation: CKR "failed to conduct an accurate and thorough risk analysis of the potential risks and vulnerabilities to ePHI held by CKR," as required under the Security Rule's risk analysis provision, 45 C.F.R. § 164.308(a)(1)(ii)(A).
              </p>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                CKR agreed to pay OCR <strong>$185,000</strong> in a lump sum and entered a two-year corrective action plan (CAP), without admitting liability. OCR Director Paula M. Stannard put the underlying message plainly: "Conducting an accurate and thorough risk analysis is fundamental to effective cybersecurity and Security Rule compliance. Failures to conduct a risk analysis can leave HIPAA regulated entities vulnerable to cyberattacks and breaches."
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What the corrective action plan actually says, line by line
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-4">
                "Corrective action plan" sounds abstract until you read one. CKR's CAP, attached as Appendix A to the resolution agreement, is a specific, dated list of obligations CKR must meet for two years — with OCR monitoring compliance throughout:
              </p>
              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Risk analysis and risk management, at least annually',
                    desc: 'CKR must conduct a Security Rule risk analysis and develop or revise a corresponding risk management plan — not once, but at least every year, and whenever its environment, federal guidance, or an audit finding changes.',
                  },
                  {
                    title: 'Policies distributed and certified before anyone gets access',
                    desc: 'Privacy, Security, and Breach Notification policies must be revised against the risk analysis, distributed to every workforce member (new hires within 30 days), and backed by a signed certification. CKR "shall not provide access to ePHI" to anyone who hasn’t signed that certification.',
                  },
                  {
                    title: 'Training within 60 days, then every 12 months',
                    desc: 'Every workforce member gets HIPAA training specific to their job duties within 60 days of the plan taking effect, and at least annually after that — again gated by a signed certification before ePHI access is granted.',
                  },
                  {
                    title: 'Thirty-day written reports on policy violations',
                    desc: 'If CKR learns a workforce member violated its policies, it must investigate and, if confirmed, report the "Reportable Event" to OCR in writing within 30 days — including what happened, who was involved, and what sanctions or fixes followed.',
                  },
                  {
                    title: 'Signed annual attestations to OCR, for two years',
                    desc: 'An owner or officer must personally attest, every year, that the risk analysis, policy updates, and training actually happened — plus a summary of any Reportable Events. False attestations carry their own exposure.',
                  },
                  {
                    title: 'Six years of document retention',
                    desc: 'CKR must keep every record showing CAP compliance for six years from the effective date, and produce it to OCR on request — well beyond the two-year compliance term itself.',
                  },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-[#0D0D0D] font-medium mb-2 text-base">{item.title}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                If CKR breaches the CAP and doesn't cure it within 30 days, OCR can proceed to a civil money penalty under 45 C.F.R. Part 160 — on top of the $185,000 already paid. The CAP isn't a fine with paperwork attached; it's two years of OCR having a standing, auditable claim on the practice's compliance program.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                This is not an isolated enforcement action
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                OCR's press release notes that this settlement is its <strong>24th ransomware enforcement action</strong> and its <strong>15th enforcement action under its Risk Analysis Initiative</strong> — a standing OCR program specifically targeting entities that failed to conduct the risk analysis the Security Rule requires. The pattern is the point: OCR is not auditing whether a breach happened (breaches are now routine) but whether the entity could show, beforehand, that it had assessed where its ePHI lives, how it flows through its systems, and who can access it. CKR's single cited violation — no accurate and thorough risk analysis — is the same root cause OCR has flagged repeatedly across radiology, hospital, and health-plan settlements alike.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                What a vendor can pre-empt — and what it can't
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-6">
                A practice's risk analysis obligation is non-delegable — no vendor contract satisfies it on the practice's behalf. But several of the deficiencies that show up in CAPs like CKR's trace directly to gaps an AI-reporting or cloud-reporting vendor's contract and architecture can help close, because they supply the documentation a risk analysis depends on:
              </p>
              <div className="table-scroll table-scroll--light overflow-x-auto mb-8">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">CAP-style obligation</th>
                      <th className="py-3 pr-4 text-[#0D0D0D] text-sm font-medium">What it requires</th>
                      <th className="py-3 text-[#0D0D0D] text-sm font-medium">Vendor contract term that helps</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#555] text-[14px] font-light">
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Know where ePHI lives and flows</td>
                      <td className="py-3 pr-4">Document how studies and reports enter, move through, and leave every system, including third-party ones</td>
                      <td className="py-3">A signed Business Associate Agreement (BAA) naming exactly what PHI the vendor touches and where it's hosted</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Audit controls on system activity</td>
                      <td className="py-3 pr-4">Record and be able to review who accessed which study or report, and when</td>
                      <td className="py-3">Vendor-side audit logging exposed to the practice, not just retained internally by the vendor</td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Authenticate and limit access to ePHI</td>
                      <td className="py-3 pr-4">Ensure only authorized users can reach ePHI, scoped to their job duties</td>
                      <td className="py-3">Role-based access controls and single sign-on enforced in the vendor's platform, not left to shared logins</td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 font-medium text-[#0D0D0D]">Encrypt ePHI in transit and at rest</td>
                      <td className="py-3 pr-4">Guard against unauthorized access if a system is breached or a device is lost</td>
                      <td className="py-3">Documented encryption standards in the vendor's security attestations, verifiable at contracting time</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                Those four categories are drawn directly from OCR's own list of recommended cyber-threat mitigations attached to the CKR announcement, alongside periodic risk analysis and regular HIPAA training. A practice still has to do its own risk analysis and keep its own policies current — a CAP wouldn't exist if that step could be outsourced — but a vendor that can hand over a signed BAA, exportable audit logs, and documented access controls on request is handing the practice exactly the evidence its risk analysis needs, and exactly what an OCR investigator asks to see first.
              </p>

              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-4">
                Where this fits with AI-assisted CT reporting
              </h2>
              <p className="text-[#444] text-[15px] leading-[1.65] font-light mb-8">
                CKR's case is a reminder that the compliance exposure in imaging doesn't start with AI — it starts with ordinary infrastructure that holds ePHI, AI-assisted or not. The practical question for a practice evaluating any reporting vendor, AI or otherwise, is whether that vendor can produce a signed BAA, exportable access and audit logs, and documented encryption before a contract is signed, not after a breach report is filed. xAID's reporting workflow is built around that same evidentiary standard — a BAA, audit-logged access, and a documented chain from draft to a <Link to="/blog/is-ai-radiology-reporting-hipaa-compliant/" className="text-xaid-blue-strong underline underline-offset-2">ready-to-sign report</Link> that the client's reading radiologist signs — so the paperwork a risk analysis needs is already available, not reconstructed under OCR's clock.
              </p>

              {/* FAQ */}
              <h2 className="text-[28px] font-normal leading-[1.15] text-[#0D0D0D] mb-6">Frequently asked questions</h2>
              <div className="space-y-6">
                {[
                  {
                    q: 'What is a HIPAA corrective action plan?',
                    a: 'A corrective action plan (CAP) is a binding set of remediation steps that the HHS Office for Civil Rights (OCR) attaches to a resolution agreement after finding a HIPAA violation. It typically requires the organization to conduct a risk analysis, build or revise a risk management plan, update its privacy and security policies, retrain its workforce, and report progress to OCR annually — usually for one to two years, with OCR able to seek civil money penalties if the organization breaches the plan.',
                  },
                  {
                    q: 'What did OCR find wrong with Central Kentucky Radiology?',
                    a: "OCR's investigation, opened after a ransomware attack exposed the protected health information of 166,953 people, found that Central Kentucky Radiology failed to conduct an accurate and thorough risk analysis of the risks and vulnerabilities to its electronic protected health information, as required by the HIPAA Security Rule's risk analysis provision (45 C.F.R. § 164.308(a)(1)(ii)(A)). The practice agreed to pay $185,000 and accept a two-year corrective action plan, without admitting liability.",
                  },
                  {
                    q: 'What does a HIPAA corrective action plan actually require a radiology practice to do?',
                    a: 'In the Central Kentucky Radiology case, the plan requires: an annual, documented risk analysis and risk management plan; privacy, security, and breach notification policies reviewed and revised against that analysis; those policies distributed to every workforce member with a signed certification before any workforce member gets ePHI access; HIPAA training within 60 days of the effective date and annually after that, also gated by a signed certification; written reports to OCR within 30 days of any policy violation by a workforce member; annual compliance attestations signed by an owner or officer; and six years of document retention, all supervised by OCR for the two-year compliance term.',
                  },
                  {
                    q: 'How can AI-reporting vendor contracts help prevent the deficiencies OCR cited?',
                    a: "A signed Business Associate Agreement, vendor-side audit logging of every access to a study or report, role-based access controls, and documented encryption in transit and at rest give a practice the technical and administrative evidence a risk analysis is supposed to produce — and the exact artifacts OCR's investigators ask for. They don't replace a practice's own risk analysis, but a vendor that can hand over this documentation on request removes one of the most common gaps OCR cites: an entity that can't show it actually assessed where its ePHI lives and who touches it.",
                  },
                ].map((item) => (
                  <div key={item.q} className="border-b border-gray-100 pb-6">
                    <h3 className="text-[#0D0D0D] font-medium mb-2">{item.q}</h3>
                    <p className="text-[#666] text-[15px] leading-[1.65] font-light">{item.a}</p>
                  </div>
                ))}
              </div>

              <p className="text-[#757575] text-[13px] leading-[1.6] font-light mt-10">
                Source: HHS Office for Civil Rights, <a href="https://www.hhs.gov/press-room/hhs-ocr-settles-ransomware-investigation-of-central-kentucky-radiology-pllc.html" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">"HHS Office for Civil Rights Settles Ransomware Investigation of Central Kentucky Radiology, PLLC"</a> (December 17, 2026); the <a href="https://www.hhs.gov/sites/default/files/racap-central-kentucky-radiology-ocr-test.pdf" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Resolution Agreement and Corrective Action Plan</a>; and coverage by <a href="https://radiologybusiness.com/topics/healthcare-management/healthcare-policy/hhs-orders-kentucky-radiology-practice-pay-fine-make-corrections-following-cyberattack" target="_blank" rel="noopener noreferrer" className="text-[#666] underline hover:text-xaid-blue">Radiology Business</a>. Figures are rounded as reported.
              </p>

            </div>
          </div>
        </article>

        <BlogCTA
          heading="Evaluate vendor compliance before OCR does it for you"
          sub="See how xAID's AI CT reporting handles BAAs, audit logging, and access controls from day one. Try it on 5 free studies."
          primaryLabel="Request free pilot"
          primaryTo="/#contact-us"
          secondaryLabel="Read the HIPAA compliance checklist"
          secondaryTo="/blog/is-ai-radiology-reporting-hipaa-compliant/"
        />

        {/* Related */}
        <section className="section-padding">
          <div className="container-xaid max-w-3xl mx-auto">
            <h2 className="text-xl font-normal text-white mb-6">Related</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link to="/blog/is-ai-radiology-reporting-hipaa-compliant/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Compliance</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">Is AI Radiology Reporting HIPAA Compliant?</div>
              </Link>
              <Link to="/blog/healthcare-cybersecurity-ai-attacks-imaging-vendors/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Market &amp; Policy</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">RadNet's AI-Driven Cyberattacks: A Cybersecurity Wake-Up Call</div>
              </Link>
              <Link to="/blog/hospital-cyberattack-radiology-reporting-continuity/" className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors group">
                <div className="text-xaid-blue text-xs font-medium mb-2">Operations</div>
                <div className="text-white text-sm font-medium group-hover:text-xaid-blue transition-colors leading-snug">A Hospital Cyberattack Shut Down Imaging for 5+ Weeks</div>
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default HipaaCorrectiveActionPlanRadiology;
