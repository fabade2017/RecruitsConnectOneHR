export type CaseStudy = {
  id?: string;
  slug: string;
  name: string;
  role: string;
  org: string;
  location: string;
  sector: string;
  headline: string;
  quote: string;
  metrics: { k: string; v: string }[];
  problem: string;
  solution: string[];
  result: string[];
  videoUrl?: string;
  isVisible?: boolean;
  sortOrder?: number;
};

export const DEFAULT_CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sterling-bank',
    name: 'Aisha Bello',
    role: 'Chief Human Resources Officer',
    org: 'Sterling Bank',
    location: 'Lagos, Nigeria',
    sector: 'Banking',
    headline: '48 branches, one payroll, zero month-end panic',
    quote:
      'OneHR cut our payroll errors by 92% and gave us real-time visibility across 48 branches. HR Health is our new board metric.',
    metrics: [
      { k: 'Payroll errors', v: '−92%' },
      { k: 'Branches live', v: '48' },
      { k: 'Month-end close', v: '3 days → 4 hrs' },
    ],
    problem:
      'Staff records lived in one system, payroll in Excel, and branch attendance in paper registers. Every payday month was a fire drill, and no one could answer "who is in which branch right now" without a phone call.',
    solution: [
      'Historical payslips imported and reconciled against the old Excel payroll for three months before cutover.',
      'Facial + mobile clocking rolled out to all 48 branches with a two-week parallel run.',
      'Branch-level attendance and payroll accuracy published to the exec team every Monday.',
    ],
    result: [
      'Payroll errors down 92% in the first quarter after go-live.',
      'HR Health score adopted as the standing board-level people metric.',
      'Month-end payroll reconciliation reduced from three days to roughly four hours.',
    ],
    videoUrl: undefined,
  },
  {
    slug: 'lagoon-hospitals',
    name: 'Dr. Emeka Okafor',
    role: 'Medical Director',
    org: 'Lagoon Hospitals',
    location: 'Victoria Island, Lagos',
    sector: 'Healthcare',
    headline: 'Night shifts stopped paying for ghosts',
    quote:
      '24h rosters, facial clocking and exception flags stopped buddy-punching overnight. Audit-ready.',
    metrics: [
      { k: 'Night-shift fraud', v: 'Eliminated' },
      { k: 'Roster build time', v: 'Days → 1 hr' },
      { k: 'Audit requests', v: 'Same-day' },
    ],
    problem:
      'Twenty-four hour rosters across four facilities meant night staff were clocking in for colleagues. The ward managers knew, could not prove it, and payroll was paying for hours nobody worked.',
    solution: [
      'Face + motion liveness clocking enabled for clinical staff, with GPS left strictly opt-in.',
      'Duplicate-match and impossible-travel exceptions routed to a daily HR review queue.',
      'Shift allowances, night rates and overtime thresholds rebuilt as payroll rules instead of manual additions.',
    ],
    result: [
      'Buddy-punching on night duty stopped within the first month.',
      'Exception review now happens daily instead of surfacing at month-end.',
      'External audit requests answered same-day from the shift and payroll audit trail.',
    ],
    videoUrl: undefined,
  },
  {
    slug: 'edubridge',
    name: 'Funmi Adeyemi',
    role: 'Chief Executive Officer',
    org: 'EduBridge Academy',
    location: 'Ikeja, Lagos',
    sector: 'Education',
    headline: 'From hire to alumni in one place',
    quote:
      'Onboarding to alumni in one place. Our managers finally answer “What is happening right now?”',
    metrics: [
      { k: 'Onboarding time', v: '2 wks → 3 days' },
      { k: 'Payroll days', v: '1 → same day' },
      { k: 'HR queries', v: '−70%' },
    ],
    problem:
      'Teachers, support staff and drivers were tracked separately, so term-based payroll was rebuilt from scratch every term and staff had to ask HR for their own attendance record and payslip.',
    solution: [
      'Academic calendar loaded so leave requests are checked against exam weeks automatically.',
      'Term-based pay scales, prorating and mid-term adjustments converted into payroll rules.',
      'Self-service enabled for every staff member to see their own payslip, attendance and leave balance.',
    ],
    result: [
      'Onboarding a new member of staff cut from two weeks to three days.',
      'Termly payroll now runs on the same day every term.',
      'Routine HR queries down roughly 70% thanks to self-service.',
    ],
    videoUrl: undefined,
  },
];
