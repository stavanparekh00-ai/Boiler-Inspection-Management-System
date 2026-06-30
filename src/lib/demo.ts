import type { Boiler, Inspection } from "../types";
import { WORKFLOW_STEPS } from "../types";

/** Bump when the seeded demo fleet changes so visitors get the latest data. */
export const DEMO_DATA_VERSION = 2;

const DAY = 1000 * 60 * 60 * 24;

function iso(daysAgo: number, hour = 9): string {
  const d = new Date(Date.now() - daysAgo * DAY);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function dateOnly(daysAgo: number): string {
  return new Date(Date.now() - daysAgo * DAY).toISOString().slice(0, 10);
}

function completedSteps(
  startDaysAgo: number,
  notes: Partial<Record<string, string>> = {}
): Inspection["steps"] {
  return WORKFLOW_STEPS.map((s, i) => ({
    key: s.key,
    label: s.label,
    completed: true,
    completedAt: iso(startDaysAgo - i, 10 + i),
    notes: notes[s.key] ?? "",
  }));
}

function partialSteps(
  completedCount: number,
  startDaysAgo: number,
  notes: Partial<Record<string, string>> = {}
): Inspection["steps"] {
  return WORKFLOW_STEPS.map((s, i) => ({
    key: s.key,
    label: s.label,
    completed: i < completedCount,
    completedAt: i < completedCount ? iso(startDaysAgo - i, 10 + i) : null,
    notes: i < completedCount ? notes[s.key] ?? "" : "",
  }));
}

export function createDemoBoilers(): Boiler[] {
  return [
    // GREEN — passed & complete (archived), with prior history
    {
      id: "blr_riverside_a1",
      name: "Riverside A1",
      type: "Water-tube",
      capacity: "8,500 kg/h",
      pressureRating: "18 bar",
      manufacturer: "Cleaver-Brooks",
      installDate: "2016-04-12",
      location: "Riverside Plant — Hall A",
      inspectionIntervalDays: 365,
      activeInspection: null,
      history: [
        {
          id: "insp_riverside_current",
          date: dateOnly(12),
          startedAt: iso(12, 8),
          completedAt: iso(8, 16),
          notes: "Annual statutory inspection. All readings within tolerance.",
          result: "pass",
          steps: completedSteps(12, {
            inspection: "Visual and ultrasonic shell inspection passed.",
            invoice: "Inspector invoice #INV-4821 received and approved.",
            po: "PO #PO-2026-114 raised for certification body.",
            certificate_received:
              "Certificate #RA1-2026-04 received from M. Doyle.",
            certificate_installed:
              "Certificate filed and posted on the boiler house board.",
          }),
          repairs: [],
          status: "completed",
        },
        {
          id: "insp_riverside_prev",
          date: dateOnly(380),
          startedAt: iso(380, 8),
          completedAt: iso(376, 15),
          notes: "Previous annual inspection.",
          result: "pass",
          steps: completedSteps(380),
          repairs: [],
          status: "completed",
        },
      ],
    },

    // AMBER — inspection underway (workflow in progress)
    {
      id: "blr_north_dock_2",
      name: "North Dock 2",
      type: "Fire-tube",
      capacity: "4,200 kg/h",
      pressureRating: "12 bar",
      manufacturer: "Fulton",
      installDate: "2019-09-01",
      location: "North Dock — Boiler House 2",
      inspectionIntervalDays: 365,
      activeInspection: {
        id: "insp_northdock_active",
        date: dateOnly(3),
        startedAt: iso(3, 9),
        completedAt: null,
        notes: "Routine annual inspection in progress.",
        result: "pass",
        steps: partialSteps(2, 3, {
          inspection: "Shell, tubes and mountings inspected — no defects.",
          invoice: "Inspection invoice received, awaiting PO.",
        }),
        repairs: [],
        status: "in-progress",
      },
      history: [],
    },

    // RED — failed, needs repairs
    {
      id: "blr_west_annex_5",
      name: "West Annex 5",
      type: "Condensing",
      capacity: "1,100 kW",
      pressureRating: "6 bar",
      manufacturer: "Viessmann",
      installDate: "2021-02-20",
      location: "West Annex — Mechanical Room",
      inspectionIntervalDays: 180,
      activeInspection: {
        id: "insp_westannex_failed",
        date: dateOnly(5),
        startedAt: iso(5, 9),
        completedAt: null,
        notes:
          "Failed: relief valve lifting below set pressure and a weeping flange on the return header.",
        result: "fail",
        steps: [],
        repairs: [
          {
            id: "rep_west_1",
            loggedAt: iso(4, 11),
            description: "Replaced pressure relief valve (set 6 bar) and re-sealed.",
          },
          {
            id: "rep_west_2",
            loggedAt: iso(2, 14),
            description: "Renewed return header flange gasket; torqued to spec.",
          },
        ],
        status: "in-progress",
      },
      history: [
        {
          id: "insp_west_prev",
          date: dateOnly(190),
          startedAt: iso(190, 9),
          completedAt: iso(189, 13),
          notes: "Six-month inspection.",
          result: "pass",
          steps: completedSteps(190),
          repairs: [],
          status: "completed",
        },
      ],
    },

    // GRAY — no inspection started yet, and OVERDUE
    {
      id: "blr_south_yard_7",
      name: "South Yard 7",
      type: "Fire-tube",
      capacity: "2,800 kg/h",
      pressureRating: "10 bar",
      manufacturer: "Hurst",
      installDate: dateOnly(500),
      location: "South Yard — Skid 7",
      inspectionIntervalDays: 365,
      activeInspection: null,
      history: [],
    },

    // GRAY — no inspection, DUE SOON
    {
      id: "blr_lab_unit_3",
      name: "Lab Unit 3",
      type: "Electric",
      capacity: "350 kW",
      pressureRating: "4 bar",
      manufacturer: "Chromalox",
      installDate: dateOnly(345),
      location: "R&D Building — Sub-basement",
      inspectionIntervalDays: 365,
      activeInspection: null,
      history: [],
    },

    // GREEN — completed (archived), due soon for next round
    {
      id: "blr_central_steam_1",
      name: "Central Steam 1",
      type: "Water-tube",
      capacity: "12,000 kg/h",
      pressureRating: "22 bar",
      manufacturer: "Babcock",
      installDate: "2014-07-30",
      location: "Central Energy Centre — Hall 1",
      inspectionIntervalDays: 365,
      activeInspection: null,
      history: [
        {
          id: "insp_central_current",
          date: dateOnly(345),
          startedAt: iso(345, 8),
          completedAt: iso(341, 17),
          notes: "Annual inspection — boiler in excellent condition.",
          result: "pass",
          steps: completedSteps(345, {
            certificate_received: "Certificate #CS1-2025 received.",
            certificate_installed: "Certificate installed and logged.",
          }),
          repairs: [],
          status: "completed",
        },
        {
          id: "insp_central_h1",
          date: dateOnly(715),
          startedAt: iso(715, 8),
          completedAt: iso(710, 16),
          notes: "Prior annual inspection.",
          result: "pass",
          steps: completedSteps(715),
          repairs: [],
          status: "completed",
        },
        {
          id: "insp_central_h2",
          date: dateOnly(1080),
          startedAt: iso(1080, 8),
          completedAt: iso(1074, 12),
          notes: "Inspection after minor economizer repair.",
          result: "fail",
          steps: [],
          repairs: [
            {
              id: "rep_central_h2_1",
              loggedAt: iso(1078, 10),
              description: "Replaced corroded economizer tube section.",
            },
          ],
          status: "completed",
        },
      ],
    },

    // AMBER — inspection nearly complete (4 of 5 workflow steps done)
    {
      id: "blr_harbor_unit_6",
      name: "Harbor Unit 6",
      type: "Fire-tube",
      capacity: "3,600 kg/h",
      pressureRating: "14 bar",
      manufacturer: "Lochinvar",
      installDate: "2018-03-15",
      location: "Harbor Facility — Unit 6",
      inspectionIntervalDays: 365,
      activeInspection: {
        id: "insp_harbor_active",
        date: dateOnly(7),
        startedAt: iso(7, 8),
        completedAt: null,
        notes: "Annual inspection passed. Awaiting final certificate installation.",
        result: "pass",
        steps: partialSteps(4, 7, {
          inspection: "Tubes, refractory and safety devices inspected — satisfactory.",
          invoice: "Invoice #INV-5102 from Allied Inspections received.",
          po: "PO #PO-2026-138 issued to certification body.",
          certificate_received:
            "Certificate #HU6-2026-02 received; physical install pending.",
        }),
        repairs: [],
        status: "in-progress",
      },
      history: [
        {
          id: "insp_harbor_prev",
          date: dateOnly(372),
          startedAt: iso(372, 8),
          completedAt: iso(368, 15),
          notes: "Previous annual inspection.",
          result: "pass",
          steps: completedSteps(372),
          repairs: [],
          status: "completed",
        },
      ],
    },

    // RED — recently failed, repair work just started
    {
      id: "blr_east_wing_4",
      name: "East Wing 4",
      type: "Condensing",
      capacity: "900 kW",
      pressureRating: "8 bar",
      manufacturer: "Bosch",
      installDate: "2020-11-08",
      location: "East Wing — Plant Room 4",
      inspectionIntervalDays: 180,
      activeInspection: {
        id: "insp_eastwing_failed",
        date: dateOnly(2),
        startedAt: iso(2, 10),
        completedAt: null,
        notes:
          "Failed: combustion chamber gasket deteriorated; low-water cutoff not tripping at test.",
        result: "fail",
        steps: [],
        repairs: [
          {
            id: "rep_east_1",
            loggedAt: iso(1, 9),
            description:
              "Ordered replacement LWCO probe and chamber gasket kit.",
          },
        ],
        status: "in-progress",
      },
      history: [
        {
          id: "insp_east_prev",
          date: dateOnly(185),
          startedAt: iso(185, 9),
          completedAt: iso(184, 14),
          notes: "Six-month inspection — no issues.",
          result: "pass",
          steps: completedSteps(185),
          repairs: [],
          status: "completed",
        },
      ],
    },

    // GREEN — recently completed with full certification workflow
    {
      id: "blr_main_campus_b2",
      name: "Main Campus B2",
      type: "Water-tube",
      capacity: "6,200 kg/h",
      pressureRating: "16 bar",
      manufacturer: "Miura",
      installDate: "2017-06-22",
      location: "Main Campus — Building B, Level 2",
      inspectionIntervalDays: 365,
      activeInspection: null,
      history: [
        {
          id: "insp_maincampus_current",
          date: dateOnly(18),
          startedAt: iso(18, 7),
          completedAt: iso(14, 16),
          notes:
            "Annual inspection complete. Minor scale buildup noted on sight glass only.",
          result: "pass",
          steps: completedSteps(18, {
            inspection: "Pressure test and safety valve bench test passed.",
            invoice: "Invoice #INV-4988 approved by facilities.",
            po: "PO #PO-2026-121 processed.",
            certificate_received: "Certificate #MCB2-2026-01 on file.",
            certificate_installed:
              "Certificate mounted adjacent to boiler control panel.",
          }),
          repairs: [],
          status: "completed",
        },
        {
          id: "insp_maincampus_prev",
          date: dateOnly(383),
          startedAt: iso(383, 8),
          completedAt: iso(379, 14),
          notes: "Prior annual inspection.",
          result: "pass",
          steps: completedSteps(383),
          repairs: [],
          status: "completed",
        },
      ],
    },
  ];
}
