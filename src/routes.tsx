import { lazy, Suspense, type ComponentType } from 'react';

// Route-level code splitting that stays compatible with react-snap prerender +
// hydrateRoot. Plain React.lazy suspends on first render even when the chunk
// is already downloaded, which breaks hydration of snapshot HTML (no SSR
// Suspense markers exist). So: main.tsx awaits preloadRoute(pathname) BEFORE
// hydrating; the resolved component lands in `resolved` and renders
// synchronously — hydration sees exactly the prerendered tree. Client-side
// navigations (cache miss) fall back to lazy + Suspense, which is fine after
// hydration.
//
// The homepage (Index) stays in the main bundle on purpose: it is the entry
// page for most visits and must not pay an extra chunk round-trip.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PageModule = { default: ComponentType<any> };

export const routeImporters: Record<string, () => Promise<PageModule>> = {
  '/privacy-policy': () => import('./pages/PrivacyPolicy'),
  '/pricing': () => import('./pages/Pricing'),
  '/ai-vs-teleradiology': () => import('./pages/AiVsTeleradiology'),
  '/for-outpatient-imaging-centers': () => import('./pages/ForOutpatientCenters'),
  '/for-teleradiology-companies': () => import('./pages/ForTeleradiologyCompanies'),
  '/ai-vs-locum-radiologist': () => import('./pages/AiVsLocumRadiologist'),
  '/for-radiology-groups': () => import('./pages/ForRadiologyGroups'),
  '/for-small-hospitals': () => import('./pages/ForSmallHospitals'),
  '/compliance': () => import('./pages/Compliance'),
  '/accuracy': () => import('./pages/Accuracy'),
  '/head-ct-ai-report': () => import('./pages/HeadCtReport'),
  '/chest-ct-ai-report': () => import('./pages/ChestCtReport'),
  '/abdomen-ct-ai-report': () => import('./pages/AbdomenCtReport'),
  '/integrations': () => import('./pages/Integrations'),
  '/how-ai-ct-reporting-works': () => import('./pages/HowAiCtReportingWorks'),
  '/blog': () => import('./pages/Blog'),
  '/blog/whole-body-mri-screening-incidental-findings': () => import('./pages/blog/WholeBodyMriScreeningIncidentalFindings'),
  '/blog/breast-cancer-risk-model-ct-triage': () => import('./pages/blog/BreastCancerRiskModelCtTriage'),
  '/blog/advanced-practice-provider-lung-screening-orders': () => import('./pages/blog/AdvancedPracticeProviderLungScreeningOrders'),
  '/blog/amyloid-related-imaging-abnormalities-reporting-volume': () => import('./pages/blog/AmyloidRelatedImagingAbnormalitiesReportingVolume'),
  '/blog/hipaa-corrective-action-plan-radiology': () => import('./pages/blog/HipaaCorrectiveActionPlanRadiology'),
  '/blog/coronary-artery-calcium-score-risk-reclassification': () => import('./pages/blog/CoronaryArteryCalciumScoreRiskReclassification'),
  '/blog/healthcare-cybersecurity-ai-attacks-imaging-vendors': () => import('./pages/blog/HealthcareCybersecurityAiAttacksImagingVendors'),
  '/blog/radiologist-turnaround-time-performance-metric': () => import('./pages/blog/RadiologistTurnaroundTimePerformanceMetric'),
  '/blog/how-referring-physicians-read-radiology-reports': () => import('./pages/blog/HowReferringPhysiciansReadRadiologyReports'),
  '/blog/state-ai-regulation-imaging-compliance-checklist': () => import('./pages/blog/StateAiRegulationImagingComplianceChecklist'),
  '/blog/teleradiology-malpractice-insurance': () => import('./pages/blog/TeleradiologyMalpracticeInsurance'),
  '/blog/medicare-advantage-imaging-denial-overturn-rate': () => import('./pages/blog/MedicareAdvantageImagingDenialOverturnRate'),
  '/blog/ai-credentialing-privileging-radiology': () => import('./pages/blog/AiCredentialingPrivilegingRadiology'),
  '/blog/hospital-cyberattack-radiology-reporting-continuity': () => import('./pages/blog/HospitalCyberattackReportingContinuity'),
  '/blog/pregnancy-brain-mri-incidental-findings': () => import('./pages/blog/PregnancyBrainMriIncidentalFindings'),
  '/blog/ct-scan-for-visceral-fat-ckm-syndrome': () => import('./pages/blog/CtScanForVisceralFatCkmSyndrome'),
  '/blog/pixel-tracking-lawsuit-healthcare-websites': () => import('./pages/blog/PixelTrackingLawsuitHealthcareWebsites'),
  '/blog/acr-ai-accreditation-vendor-selection': () => import('./pages/blog/AcrAiAccreditationVendorSelection'),
  '/blog/ct-scan-alternative-body-shape-screening': () => import('./pages/blog/CtScanAlternativeBodyShapeScreening'),
  '/blog/stat-ct-overuse-appropriate-use-criteria': () => import('./pages/blog/StatCtOveruseAppropriateUseCriteria'),
  '/blog/7t-mri-ms-lesion-reporting-time': () => import('./pages/blog/SevenTMriMsLesionReportingTime'),
  '/blog/remote-radiology-reading-throughput-bottleneck': () => import('./pages/blog/RemoteRadiologyReadingThroughputBottleneck'),
  '/blog/radiology-reporting-standards-contrast-parallel': () => import('./pages/blog/RadiologyReportingStandardsContrastParallel'),
  '/blog/shadow-ai-vibe-coding-radiology': () => import('./pages/blog/ShadowAiVibeCodingRadiology'),
  '/blog/imaging-technologist-strike-capacity-risk': () => import('./pages/blog/ImagingTechnologistStrikeCapacityRisk'),
  '/blog/mri-protocoling-reporting-bottleneck': () => import('./pages/blog/MriProtocolingReportingBottleneck'),
  '/blog/fda-ai-medical-imaging-clearance-pace': () => import('./pages/blog/FdaAiMedicalImagingClearancePace'),
  '/blog/ai-investment-scam-vendor-trust-checklist': () => import('./pages/blog/AiInvestmentScamVendorTrustChecklist'),
  '/blog/radiology-report-turnaround-time-ed-length-of-stay': () => import('./pages/blog/RadiologyReportTurnaroundTimeEdLengthOfStay'),
  '/blog/average-radiology-malpractice-claim-cost': () => import('./pages/blog/AverageRadiologyMalpracticeClaimCost'),
  '/blog/clinical-ai-liability-shared-responsibility': () => import('./pages/blog/ClinicalAiLiabilitySharedResponsibility'),
  '/blog/unitedhealthcare-pediatric-imaging-prior-authorization': () => import('./pages/blog/UnitedhealthcarePediatricImagingPriorAuth'),
  '/blog/on-site-radiologist-ct-turnaround-time': () => import('./pages/blog/OnSiteRadiologistCtTurnaroundTime'),
  '/blog/radiology-residency-food-insecurity': () => import('./pages/blog/RadiologyResidencyFoodInsecurity'),
  '/blog/ruc-survey-ai-radiology-reimbursement': () => import('./pages/blog/RucSurveyAiRadiologyReimbursement'),
  '/blog/ai-radiology-research-fda-cleared-gap': () => import('./pages/blog/AiRadiologyResearchFdaClearedGap'),
  '/blog/mini-stroke-on-ct-scan': () => import('./pages/blog/MiniStrokeOnCtScan'),
  '/blog/expedited-mammogram-recall-pathway': () => import('./pages/blog/ExpeditedMammogramRecallPathway'),
  '/blog/mobile-lung-cancer-screening-reporting-capacity': () => import('./pages/blog/MobileLungCancerScreeningReportingCapacity'),
  '/blog/coronary-ct-angiography-ai-incidental-finding': () => import('./pages/blog/CoronaryCtAngiographyAiIncidentalFinding'),
  '/blog/pancreatic-cancer-on-ct-scan': () => import('./pages/blog/PancreaticCancerOnCtScan'),
  '/blog/fda-ai-regulation-radiology-societies': () => import('./pages/blog/FdaAiRegulationRadiologySocieties'),
  '/blog/breast-cancer-ai-trustworthiness-check': () => import('./pages/blog/BreastCancerAiTrustworthinessCheck'),
  '/blog/contrast-enhanced-mammography-patient-trust': () => import('./pages/blog/ContrastEnhancedMammographyPatientTrust'),
  '/blog/lung-cancer-screening-eligibility-ehr-ai': () => import('./pages/blog/LungCancerScreeningEligibilityEhrAi'),
  '/blog/ama-agentic-ai-governance-checklist': () => import('./pages/blog/AmaAgenticAiGovernanceChecklist'),
  '/blog/pediatric-radiology-ai-fda-labeling-gap': () => import('./pages/blog/PediatricRadiologyAiFdaLabelingGap'),
  '/blog/bi-rads-pediatric-structured-reporting': () => import('./pages/blog/BiRadsPediatricStructuredReporting'),
  '/blog/misleading-imaging-claims-ai-vendor-marketing': () => import('./pages/blog/MisleadingImagingClaimsAiVendorMarketing'),
  '/blog/diagnostic-ultrasound-systems-capital-allocation': () => import('./pages/blog/DiagnosticUltrasoundCapitalAllocation'),
  '/blog/radiology-work-from-home-trainee-survey': () => import('./pages/blog/RadiologyWorkFromHomeTraineeSurvey'),
  '/blog/breakthrough-device-designation-rapid-pathway-diagnostics': () => import('./pages/blog/RapidPathwayDiagnosticsEligibility'),
  '/blog/medical-device-recall-radiologist-oversight': () => import('./pages/blog/MedicalDeviceRecallRadiologistOversight'),
  '/blog/incidental-findings-mammography-cardiac-risk': () => import('./pages/blog/IncidentalFindingsMammographyCardiacRisk'),
  '/blog/software-as-a-medical-device-warning-letter-case-study': () => import('./pages/blog/SoftwareAsAMedicalDeviceWarningLetterCaseStudy'),
  '/blog/radiology-imaging-deserts': () => import('./pages/blog/RadiologyImagingDeserts'),
  '/blog/pulmonary-fibrosis-ct-scan-data-reports-miss': () => import('./pages/blog/PulmonaryFibrosisCtScanDataReportsMiss'),
  '/blog/radiology-staffing-payer-contract-leverage': () => import('./pages/blog/RadiologyStaffingPayerContractLeverage'),
  '/blog/ai-better-informed-than-doctors': () => import('./pages/blog/AiBetterInformedThanDoctors'),
  '/blog/fda-ai-guidance-priorities-2027': () => import('./pages/blog/FdaAiGuidancePriorities2027'),
  '/blog/radiologist-workflow-interruptions': () => import('./pages/blog/RadiologistWorkflowInterruptions'),
  '/blog/radiology-efficiency-ai-adoption-study': () => import('./pages/blog/RadiologyEfficiencyAiAdoptionStudy'),
  '/blog/rsna-ai-certificate-radiologist-training': () => import('./pages/blog/RsnaAiCertificateRadiologistTraining'),
  '/blog/mri-motion-artifact-operational-cost': () => import('./pages/blog/MriMotionArtifactOperationalCost'),
  '/blog/how-ai-reduces-healthcare-costs': () => import('./pages/blog/HowAiReducesHealthcareCosts'),
  '/blog/ct-pancreatitis-organ-failure-ai-prediction': () => import('./pages/blog/CtPancreatitisOrganFailureAiPrediction'),
  '/blog/chest-ct-vertebral-bone-density-brain-aging': () => import('./pages/blog/ChestCtVertebralBoneDensityBrainAging'),
  '/blog/interventional-radiology-workforce-trends': () => import('./pages/blog/InterventionalRadiologyWorkforceTrends'),
  '/blog/ct-contrast-shortage-cost-length-of-stay': () => import('./pages/blog/CtContrastShortageCostLengthOfStay'),
  '/blog/aetna-bundled-prior-authorization-imaging-cancer-care': () => import('./pages/blog/AetnaBundledPriorAuthorizationImaging'),
  '/blog/teleradiology-follow-up-recommendation-variability': () => import('./pages/blog/TeleradiologyFollowUpRecommendationVariability'),
  '/blog/mri-technologist-shortage-radiologist-reporting-bottleneck': () => import('./pages/blog/MriTechnologistShortageReportingBottleneck'),
  '/blog/brain-metastases-mri-lung-cancer-surveillance': () => import('./pages/blog/BrainMetastasesMriLungCancerSurveillance'),
  '/blog/radiology-groups-share-infrastructure-stay-independent': () => import('./pages/blog/RadiologyGroupsShareInfrastructure'),
  '/blog/medicare-national-coverage-determination-reform': () => import('./pages/blog/MedicareNationalCoverageDeterminationReform'),
  '/blog/portable-mri-icu-reporting-bottleneck': () => import('./pages/blog/PortableMriIcuReportingBottleneck'),
  '/blog/philips-ct-recall-imaging-capacity': () => import('./pages/blog/PhilipsCtRecallImagingCapacity'),
  '/blog/radiology-joint-venture-ai-vendor-control': () => import('./pages/blog/RadiologyJointVentureAiVendorControl'),
  '/blog/mips-value-pathways-radiology': () => import('./pages/blog/MipsValuePathwaysRadiology'),
  '/blog/alara-radiation-safety-rule-change': () => import('./pages/blog/AlaraRadiationSafetyRuleChange'),
  '/blog/contrast-induced-nephropathy-ct-delays': () => import('./pages/blog/ContrastInducedNephropathyCtDelays'),
  '/blog/ai-lung-nodule-detection-time-savings': () => import('./pages/blog/AiLungNoduleDetectionTimeSavings'),
  '/blog/radiology-self-interpretation-imaging-orders': () => import('./pages/blog/RadiologySelfInterpretationImagingOrders'),
  '/blog/reduce-patient-no-shows-radiology': () => import('./pages/blog/ReducePatientNoShowsRadiology'),
  '/blog/radiology-practice-consolidation-wait-times': () => import('./pages/blog/RadiologyPracticeConsolidationWaitTimes'),
  '/blog/radiology-revenue-cycle-management': () => import('./pages/blog/RadiologyRevenueCycleManagement'),
  '/blog/radiology-second-opinion-discrepancy-rate': () => import('./pages/blog/RadiologySecondOpinionDiscrepancyRate'),
  '/blog/radiology-ai-vendor-evaluation-checklist': () => import('./pages/blog/RadiologyAiVendorEvaluationChecklist'),
  '/blog/glioblastoma-imaging-tumor-extent-reporting': () => import('./pages/blog/GlioblastomaImagingTumorExtentReporting'),
  '/blog/incidental-renal-mass-ct-report': () => import('./pages/blog/IncidentalRenalMassCtReport'),
  '/blog/radiologist-pay-stagnation-2026': () => import('./pages/blog/RadiologistPayStagnation2026'),
  '/blog/qualifying-payment-amount-no-surprises-act': () => import('./pages/blog/QualifyingPaymentAmountNoSurprisesAct'),
  '/blog/cloud-based-medical-image-sharing': () => import('./pages/blog/CloudBasedMedicalImageSharing'),
  '/blog/coalition-for-health-ai-vendor-security-checklist': () => import('./pages/blog/CoalitionForHealthAiVendorSecurityChecklist'),
  '/blog/radiology-viewer-software-reporting-bottleneck': () => import('./pages/blog/RadiologyViewerSoftwareReportingBottleneck'),
  '/blog/fda-approved-ai-radiology-funding-bill': () => import('./pages/blog/FdaApprovedAiRadiologyFundingBill'),
  '/blog/ai-in-radiology': () => import('./pages/blog/AiInRadiology'),
  '/blog/nighthawk-radiology': () => import('./pages/blog/NighthawkRadiology'),
  '/blog/teleradiology-jobs': () => import('./pages/blog/TeleradiologyJobs'),
  '/blog/patients-first-act-radiology': () => import('./pages/blog/PatientsFirstActRadiology'),
  '/blog/enterprise-imaging-modernization-capital-gap': () => import('./pages/blog/EnterpriseImagingModernizationCapitalGap'),
  '/blog/radiology-reporting-guide': () => import('./pages/blog/RadiologyReportingGuide'),
  '/blog/automation-bias-radiology-ai': () => import('./pages/blog/AutomationBiasRadiologyAi'),
  '/blog/what-is-teleradiology': () => import('./pages/blog/WhatIsTeleradiology'),
  '/blog/2027-medicare-physician-fee-schedule-radiology': () => import('./pages/blog/MedicareFeeSchedule2027Radiology'),
  '/blog/will-ai-replace-radiologists': () => import('./pages/blog/WillAiReplaceRadiologists'),
  '/blog/ct-scan-for-pulmonary-embolism-cancer-patients': () => import('./pages/blog/CtScanPulmonaryEmbolismCancer'),
  '/blog/low-value-imaging-clinician-knowledge': () => import('./pages/blog/LowValueImagingClinicianKnowledge'),
  '/blog/how-accurate-is-ai-radiology-reporting': () => import('./pages/blog/HowAccurateIsAiRadiology'),
  '/blog/radiologist-shortage-2026-ai-ct-reporting': () => import('./pages/blog/RadiologistShortage2026'),
  '/blog/ct-report-turnaround-time-benchmarks-2026': () => import('./pages/blog/CtReportTurnaroundTime'),
  '/blog/ai-teleradiology-vs-traditional-teleradiology-2026': () => import('./pages/blog/AiTeleradiologyVsTraditional'),
  '/blog/is-ai-radiology-reporting-hipaa-compliant': () => import('./pages/blog/HipaaCompliantAiRadiology'),
  '/blog/ai-radiology-reporting-buyers-guide-2026': () => import('./pages/blog/AiRadiologyBuyersGuide'),
  '/blog/ct-radiology-coverage-costs-2026': () => import('./pages/blog/CtRadiologyCoverageCosts'),
  '/blog/how-to-switch-from-teleradiology-to-ai-ct-reporting': () => import('./pages/blog/HowToSwitchToAiRadiology'),
  '/blog/after-hours-radiology-coverage-options': () => import('./pages/blog/AfterHoursRadiologyCoverage'),
  '/blog/ai-radiology-terminology-glossary': () => import('./pages/blog/AiRadiologyGlossary'),
  '/blog/ai-radiology-for-small-hospitals-2026': () => import('./pages/blog/SmallHospitalRadiology'),
  '/blog/foundation-models-vs-narrow-ai-radiology': () => import('./pages/blog/FoundationModelsVsNarrowAI'),
  '/blog/performance-based-pricing-radiology-ai': () => import('./pages/blog/PerformanceBasedPricingRadiologyAI'),
  '/blog/should-patients-be-told-when-ai-reads-their-scan': () => import('./pages/blog/AiDisclosurePatientTrust'),
  '/blog/ai-radiology-reporting-draft-then-sign': () => import('./pages/blog/GenerativeAiRadiologyReportingDraft'),
  '/blog/radiology-ai-access-disparities': () => import('./pages/blog/RadiologyAiAccessDisparities'),
  '/blog/how-ai-cuts-mri-wait-times': () => import('./pages/blog/AiMriWaitTimesThroughput'),
  '/blog/lung-cancer-screening-ct-criteria': () => import('./pages/blog/LungCancerScreeningCtCriteria'),
  '/blog/medical-device-cybersecurity': () => import('./pages/blog/MedicalDeviceCybersecurity'),
  '/blog/radiology-prior-authorization-imaging-throughput': () => import('./pages/blog/RadiologyPriorAuthorizationThroughput'),
  '/blog/wrong-patient-radiology-error': () => import('./pages/blog/WrongPatientRadiologyError'),
  '/blog/radiology-malpractice-ai-reporting': () => import('./pages/blog/RadiologyMalpracticeAiReporting'),
  '/blog/radiology-ai-clinical-outcomes-evidence-gap': () => import('./pages/blog/RadiologyAiClinicalOutcomesEvidenceGap'),
  '/blog/incidental-lung-nodule-malignancy-risk-ai': () => import('./pages/blog/IncidentalLungNoduleMalignancyRisk'),
  '/blog/radiology-outsourcing-gone-wrong': () => import('./pages/blog/RadiologyOutsourcingGoneWrong'),
  '/blog/site-neutral-payments-imaging': () => import('./pages/blog/SiteNeutralPaymentsImaging'),
  '/blog/teleradiology-companies-policy-watchlist': () => import('./pages/blog/TeleradiologyCompaniesPolicyWatchlist'),
  '/blog/lung-cancer-screening-program-integration': () => import('./pages/blog/LungCancerScreeningProgramIntegration'),
  '/blog/radiologist-salary-transparency-2026': () => import('./pages/blog/RadiologistSalaryTransparency'),
  '/blog/best-metro-areas-for-radiologists-2026': () => import('./pages/blog/BestMetroAreasForRadiologists'),
  '/blog/radiology-private-equity-stay-independent': () => import('./pages/blog/RadiologyPrivateEquityStayIndependent'),
  '/blog/overutilization-of-medical-imaging': () => import('./pages/blog/OverutilizationOfMedicalImaging'),
  '/blog/how-to-choose-a-teleradiology-company': () => import('./pages/blog/HowToChooseATeleradiologyCompany'),
  '/blog/incidental-findings-chest-ct-breast-lesions': () => import('./pages/blog/IncidentalFindingsChestCtBreastLesions'),
  '/blog/ai-radiology-quality-assurance': () => import('./pages/blog/AiRadiologyQualityAssurance'),
  '/blog/radiology-report-language-precision': () => import('./pages/blog/RadiologyReportLanguagePrecision'),
  '/blog/clinical-indication-radiology-orders': () => import('./pages/blog/ClinicalIndicationRadiologyOrders'),
  '/blog/radiologist-medicare-pay-increase-2027': () => import('./pages/blog/RadiologistMedicarePayIncrease2027'),
  '/blog/radiology-esop-sale-due-diligence': () => import('./pages/blog/RadiologyEsopSaleDueDiligence'),
};

export const normalizePath = (pathname: string): string =>
  pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const resolved = new Map<string, ComponentType<any>>();
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const lazyComponents = new Map<string, ComponentType<any>>();

export async function preloadRoute(pathname: string): Promise<void> {
  const key = normalizePath(pathname);
  const imp = routeImporters[key];
  if (!imp || resolved.has(key)) return;
  const mod = await imp();
  resolved.set(key, mod.default);
}

export function RoutePage({ path }: { path: string }) {
  const Hit = resolved.get(path);
  if (Hit) return <Hit />;
  let Lazy = lazyComponents.get(path);
  if (!Lazy) {
    Lazy = lazy(routeImporters[path]);
    lazyComponents.set(path, Lazy);
  }
  const L = Lazy;
  return (
    <Suspense fallback={null}>
      <L />
    </Suspense>
  );
}
