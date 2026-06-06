"use client";

import Link from "next/link";
import { useState } from "react";

type Role =
  | "patient"
  | "pharmacist"
  | "pharmacy_admin"
  | "payer"
  | "platform_admin";

type Screen =
  | "home"
  | "service"
  | "encounter"
  | "prescription"
  | "fulfillment"
  | "followup"
  | "claims"
  | "audit";

type EncounterStatus =
  | "draft"
  | "identity_verified"
  | "consent_completed"
  | "intake_completed"
  | "triage_completed"
  | "pharmacist_assigned"
  | "consultation_in_progress"
  | "counselling_completed"
  | "dispensing_required"
  | "fulfillment_in_progress"
  | "followup_scheduled"
  | "closed";

const roleProfiles: Record<
  Role,
  {
    label: string;
    user: string;
    subtitle: string;
    landing: string;
    nav: Array<{ id: Screen; label: string }>;
    api: string[];
  }
> = {
  patient: {
    label: "Patient",
    user: "สมชาย ใจดี",
    subtitle: "ผู้ป่วย · NHSO · identity verified",
    landing: "Patient portal",
    nav: [
      { id: "home", label: "Dashboard" },
      { id: "service", label: "เริ่มรับบริการ" },
      { id: "prescription", label: "ใบสั่งยา" },
      { id: "followup", label: "Follow-up" },
      { id: "audit", label: "Consent & history" },
    ],
    api: [
      "GET /me",
      "GET /patients/{patientId}",
      "POST /patients/{patientId}/consents",
      "POST /encounters",
      "POST /encounters/{encounterId}/clinical-intake",
    ],
  },
  pharmacist: {
    label: "Pharmacist",
    user: "ภก. ตัวอย่าง ใจดี",
    subtitle: "License 12345 · telepharmacy eligible",
    landing: "Pharmacist workbench",
    nav: [
      { id: "home", label: "Assigned queue" },
      { id: "encounter", label: "Consult workspace" },
      { id: "prescription", label: "Safety review" },
      { id: "followup", label: "Follow-up tasks" },
      { id: "audit", label: "Clinical note" },
    ],
    api: [
      "GET /pharmacists/{pharmacistId}",
      "GET /encounters?assignedPharmacistId=me",
      "PATCH /encounters/{encounterId}/status",
      "POST /encounters/{encounterId}/consultation-notes",
      "POST /encounters/{encounterId}/medication-safety-checks",
    ],
  },
  pharmacy_admin: {
    label: "Pharmacy Admin",
    user: "ร้านยาตัวอย่าง สาขานนทบุรี",
    subtitle: "Telepharmacy enabled · delivery capable",
    landing: "Pharmacy operations",
    nav: [
      { id: "home", label: "Order queue" },
      { id: "fulfillment", label: "Fulfillment" },
      { id: "prescription", label: "Inventory" },
      { id: "claims", label: "Claim status" },
      { id: "audit", label: "Chain of custody" },
    ],
    api: [
      "GET /pharmacies/{pharmacyId}",
      "GET /dispensing-orders?pharmacyId=me",
      "PATCH /dispensing-orders/{orderId}",
      "POST /dispensing-orders/{orderId}/deliveries",
      "GET /claims?pharmacyId=me",
    ],
  },
  payer: {
    label: "Payer",
    user: "NHSO reviewer",
    subtitle: "Claim review · service report",
    landing: "Payer dashboard",
    nav: [
      { id: "home", label: "Claim inbox" },
      { id: "claims", label: "Claim detail" },
      { id: "encounter", label: "Service evidence" },
      { id: "audit", label: "Audit package" },
    ],
    api: [
      "GET /claims?status=submitted",
      "GET /claims/{claimId}",
      "PATCH /claims/{claimId}/status",
      "GET /encounters/{encounterId}/claim-ready-data",
    ],
  },
  platform_admin: {
    label: "Regulator / Platform Admin",
    user: "Platform admin",
    subtitle: "Quality, credential, audit, complaints",
    landing: "Admin dashboard",
    nav: [
      { id: "home", label: "Quality dashboard" },
      { id: "audit", label: "Audit log" },
      { id: "encounter", label: "Encounter monitor" },
      { id: "claims", label: "Provider quality" },
    ],
    api: [
      "GET /admin/quality-dashboard",
      "GET /audit-logs",
      "GET /pharmacists?credentialStatus=pending",
      "GET /encounters?status=referred",
    ],
  },
};

const statusFlow: EncounterStatus[] = [
  "draft",
  "identity_verified",
  "consent_completed",
  "intake_completed",
  "triage_completed",
  "pharmacist_assigned",
  "consultation_in_progress",
  "counselling_completed",
  "dispensing_required",
  "fulfillment_in_progress",
  "followup_scheduled",
  "closed",
];

const samplePatient = {
  id: "PAT-9821",
  name: "สมชาย ใจดี",
  age: "61 ปี",
  phone: "081-234-5678",
  payer: "NHSO",
  allergies: "Penicillin · severe",
  conditions: "Hypertension, Diabetes",
  meds: "Amlodipine 5mg, Metformin 500mg",
};

const serviceOptions = [
  {
    title: "Common illness care",
    detail: "เลือกอาการ → structured intake → red flag screening",
    endpoint: "POST /encounters",
  },
  {
    title: "Hospital prescription review",
    detail: "Upload QR/PDF/image → prescription verification",
    endpoint: "POST /prescriptions",
  },
  {
    title: "Chronic refill / follow-up",
    detail: "Medication history + prescription token + follow-up",
    endpoint: "POST /encounters",
  },
  {
    title: "Adverse drug reaction consultation",
    detail: "บันทึก ADR, medication history และ referral หากจำเป็น",
    endpoint: "POST /encounters/{id}/clinical-intake",
  },
];

const queue = [
  {
    id: "ENC-24061",
    patient: "สมชาย ใจดี",
    service: "Common illness",
    status: "triage_completed",
    wait: "06:42",
    priority: "normal",
  },
  {
    id: "ENC-24062",
    patient: "มาลี พงษ์ดี",
    service: "Hospital prescription",
    status: "awaiting_prescription_clarification",
    wait: "18:20",
    priority: "high",
  },
  {
    id: "ENC-24063",
    patient: "อนันต์ กิจเจริญ",
    service: "Chronic refill",
    status: "followup_scheduled",
    wait: "due today",
    priority: "normal",
  },
];

const safetyAlerts = [
  {
    type: "Allergy",
    result: "Penicillin allergy found",
    action: "Avoid beta-lactam unless prescriber clarification",
    severity: "high",
  },
  {
    type: "Interaction",
    result: "No clinically significant interaction",
    action: "Proceed",
    severity: "low",
  },
  {
    type: "Duplicate therapy",
    result: "No duplicate therapy",
    action: "Proceed",
    severity: "low",
  },
];

const dispensingTimeline = [
  "Order received",
  "Counselling completed",
  "Inventory checked",
  "Medication packed",
  "Final pharmacist check",
  "Delivery assigned",
  "Proof of delivery pending",
];

const claimRows = [
  ["Professional service fee", "120 THB", "claimable"],
  ["Medication cost", "86 THB", "claimable"],
  ["Delivery fee", "45 THB", "claimable"],
  ["Patient co-payment", "0 THB", "none"],
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "green" | "amber" | "red" | "blue";
}) {
  return (
    <span
      className={cx(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
        tone === "neutral" && "bg-slate-100 text-slate-700",
        tone === "green" && "bg-emerald-100 text-emerald-800",
        tone === "amber" && "bg-amber-100 text-amber-800",
        tone === "red" && "bg-red-100 text-red-800",
        tone === "blue" && "bg-sky-100 text-sky-800",
      )}
    >
      {children}
    </span>
  );
}

export default function AppPrototype() {
  const [role, setRole] = useState<Role | null>(null);
  const [activeScreen, setActiveScreen] = useState<Screen>("home");
  const [statusIndex, setStatusIndex] = useState(4);
  const [selectedService, setSelectedService] = useState(0);

  const profile = role ? roleProfiles[role] : null;
  const status = statusFlow[statusIndex];

  function loginAs(nextRole: Role) {
    setRole(nextRole);
    setActiveScreen("home");
    setStatusIndex(nextRole === "patient" ? 2 : 5);
  }

  if (!role || !profile) {
    return <LoginScreen onLogin={loginAs} />;
  }

  return (
    <main className="min-h-screen bg-[#eef5f4] text-slate-950">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Link className="text-sm font-semibold text-teal-700" href="/">
                ← Home
              </Link>
              <Link
                className="text-sm font-semibold text-slate-500 hover:text-teal-700"
                href="/prototype"
              >
                Workflow prototype
              </Link>
            </div>
            <h1 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
              {profile.landing}
            </h1>
            <p className="text-sm text-slate-500">
              Logged in as {profile.user} · {profile.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="green">JWT session mock</Badge>
            <Badge>{profile.label}</Badge>
            <button
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-teal-500 hover:text-teal-800"
              onClick={() => setRole(null)}
              type="button"
            >
              Switch role
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-5 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="space-y-4">
          <nav className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
            {profile.nav.map((item) => (
              <button
                className={cx(
                  "mb-1 flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition last:mb-0",
                  activeScreen === item.id
                    ? "bg-teal-700 text-white"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-900",
                )}
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                type="button"
              >
                {item.label}
                <span>{activeScreen === item.id ? "●" : "›"}</span>
              </button>
            ))}
          </nav>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              API calls on this screen
            </p>
            <div className="mt-4 space-y-2">
              {profile.api.map((api) => (
                <code
                  className="block rounded-xl bg-slate-950 px-3 py-2 text-xs text-teal-100"
                  key={api}
                >
                  {api}
                </code>
              ))}
            </div>
          </div>
        </aside>

        <section className="space-y-5">
          <StatusHeader
            setStatusIndex={setStatusIndex}
            status={status}
            statusIndex={statusIndex}
          />

          {activeScreen === "home" ? <HomeScreen role={role} /> : null}
          {activeScreen === "service" ? (
            <PatientServiceScreen
              selectedService={selectedService}
              setSelectedService={setSelectedService}
              setStatusIndex={setStatusIndex}
            />
          ) : null}
          {activeScreen === "encounter" ? (
            <EncounterScreen role={role} setStatusIndex={setStatusIndex} />
          ) : null}
          {activeScreen === "prescription" ? <PrescriptionScreen /> : null}
          {activeScreen === "fulfillment" ? <FulfillmentScreen /> : null}
          {activeScreen === "followup" ? <FollowUpScreen /> : null}
          {activeScreen === "claims" ? <ClaimsScreen role={role} /> : null}
          {activeScreen === "audit" ? <AuditScreen role={role} /> : null}
        </section>
      </div>
    </main>
  );
}

function LoginScreen({ onLogin }: { onLogin: (role: Role) => void }) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#ccfbf1,transparent_32%),linear-gradient(135deg,#f8fafc,#ecfeff)] px-5 py-8 text-slate-950">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link className="text-sm font-semibold text-teal-700" href="/">
              ← กลับหน้า Home
            </Link>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Role-based Telepharmacy App Prototype
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Prototype รอบนี้จำลองการ login ตาม role แล้วพาเข้า portal
              ที่แต่ละบทบาทเห็นจริงตาม user flow, encounter status,
              database entities และ REST API spec v0.1
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950 p-5 text-white shadow-2xl shadow-teal-900/20">
            <p className="text-sm text-teal-200">Mock auth</p>
            <p className="mt-2 text-2xl font-semibold">OTP → JWT → /me</p>
            <code className="mt-4 block rounded-2xl bg-white/10 p-4 text-xs text-teal-100">
              POST /auth/otp/verify{"\n"}GET /me{"\n"}roles:
              patient | pharmacist | pharmacy_admin | payer | platform_admin
            </code>
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          {(Object.keys(roleProfiles) as Role[]).map((role) => {
            const profile = roleProfiles[role];
            return (
              <button
                className="rounded-3xl border border-white bg-white/90 p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl"
                key={role}
                onClick={() => onLogin(role)}
                type="button"
              >
                <Badge tone="blue">{profile.label}</Badge>
                <h2 className="mt-4 text-xl font-semibold">{profile.user}</h2>
                <p className="mt-2 min-h-14 text-sm leading-6 text-slate-600">
                  {profile.subtitle}
                </p>
                <p className="mt-6 text-sm font-semibold text-teal-700">
                  Login as {profile.label} →
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}

function StatusHeader({
  setStatusIndex,
  status,
  statusIndex,
}: {
  setStatusIndex: (index: number) => void;
  status: EncounterStatus;
  statusIndex: number;
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
            Encounter state machine
          </p>
          <h2 className="mt-2 text-2xl font-semibold">
            ENC-24061 · {status}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-40"
            disabled={statusIndex === 0}
            onClick={() => setStatusIndex(Math.max(0, statusIndex - 1))}
            type="button"
          >
            Previous
          </button>
          <button
            className="rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
            disabled={statusIndex === statusFlow.length - 1}
            onClick={() =>
              setStatusIndex(Math.min(statusFlow.length - 1, statusIndex + 1))
            }
            type="button"
          >
            Advance status
          </button>
        </div>
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {statusFlow.map((step, index) => (
          <button
            className={cx(
              "rounded-2xl px-3 py-2 text-left text-xs font-semibold",
              index === statusIndex
                ? "bg-teal-700 text-white"
                : index < statusIndex
                  ? "bg-emerald-50 text-emerald-800"
                  : "bg-slate-100 text-slate-500",
            )}
            key={step}
            onClick={() => setStatusIndex(index)}
            type="button"
          >
            {step}
          </button>
        ))}
      </div>
    </div>
  );
}

function HomeScreen({ role }: { role: Role }) {
  if (role === "patient") {
    return (
      <DashboardGrid
        cards={[
          ["Next step", "เลือกบริการหรืออัปโหลดใบสั่งยา", "POST /encounters"],
          ["Active encounter", "Common illness · triage completed", "ENC-24061"],
          ["Medication instruction", "ยังไม่มี summary ใหม่", "GET /encounters/{id}"],
          ["Follow-up", "Day 3 self-report scheduled", "GET /followups"],
        ]}
      />
    );
  }

  if (role === "pharmacist") {
    return <QueueBoard title="Assigned cases" />;
  }

  if (role === "pharmacy_admin") {
    return (
      <DashboardGrid
        cards={[
          ["Orders waiting", "5 dispensing orders", "GET /dispensing-orders"],
          ["Cold chain", "0 active cold chain delivery", "pharmacies.cold_chain_capable"],
          ["Delivery", "2 riders assigned", "POST /deliveries"],
          ["Claims", "3 draft, 1 rejected", "GET /claims"],
        ]}
      />
    );
  }

  if (role === "payer") {
    return (
      <DashboardGrid
        cards={[
          ["Claim inbox", "12 submitted claims", "GET /claims?status=submitted"],
          ["Pending clarification", "2 claims", "PATCH /claims/{id}/status"],
          ["Approved today", "8 claims", "claims.payment_status"],
          ["Rejected", "1 missing documentation", "claim_items"],
        ]}
      />
    );
  }

  return (
    <DashboardGrid
      cards={[
        ["Encounters", "128 this pilot month", "encounters"],
        ["Referral rate", "7.8%", "referrals"],
        ["ADR reports", "3 reports", "audit_logs + followups"],
        ["Credential queue", "4 pharmacists pending", "pharmacist_credentials"],
      ]}
    />
  );
}

function DashboardGrid({ cards }: { cards: string[][] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map(([title, value, footer]) => (
        <article
          className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
          key={title}
        >
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <h3 className="mt-3 text-2xl font-semibold">{value}</h3>
          <code className="mt-5 block rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-600">
            {footer}
          </code>
        </article>
      ))}
    </div>
  );
}

function PatientServiceScreen({
  selectedService,
  setSelectedService,
  setStatusIndex,
}: {
  selectedService: number;
  setSelectedService: (index: number) => void;
  setStatusIndex: (index: number) => void;
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">เลือกประเภทบริการ</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          หน้านี้จำลอง flow จาก Patient login → identity verification → consent
          → service selection ตาม MVP flow
        </p>
        <div className="mt-6 space-y-3">
          {serviceOptions.map((option, index) => (
            <button
              className={cx(
                "w-full rounded-2xl border p-4 text-left transition",
                selectedService === index
                  ? "border-teal-500 bg-teal-50"
                  : "border-slate-200 bg-slate-50 hover:border-teal-200",
              )}
              key={option.title}
              onClick={() => setSelectedService(index)}
              type="button"
            >
              <p className="font-semibold">{option.title}</p>
              <p className="mt-1 text-sm text-slate-600">{option.detail}</p>
              <code className="mt-3 block text-xs text-teal-700">
                {option.endpoint}
              </code>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Intake form preview</h2>
        <div className="mt-5 grid gap-3">
          {[
            "Chief complaint",
            "Onset / duration",
            "Severity",
            "Associated symptoms",
            "Current medications",
            "Drug allergy",
            "Pregnancy / lactation",
            "Comorbidities",
          ].map((field) => (
            <div
              className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
              key={field}
            >
              <span className="text-sm font-semibold">{field}</span>
              <Badge>clinical_intakes.intake_data JSONB</Badge>
            </div>
          ))}
        </div>
        <button
          className="mt-6 w-full rounded-2xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800"
          onClick={() => setStatusIndex(4)}
          type="button"
        >
          Submit intake → run red flag screening
        </button>
      </section>
    </div>
  );
}

function QueueBoard({ title }: { title: string }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
        {queue.map((item) => (
          <div
            className="grid gap-3 border-b border-slate-200 bg-white p-4 last:border-0 md:grid-cols-[1fr_1fr_auto]"
            key={item.id}
          >
            <div>
              <p className="font-semibold">{item.patient}</p>
              <p className="text-sm text-slate-500">{item.id}</p>
            </div>
            <div>
              <p className="text-sm font-semibold">{item.service}</p>
              <p className="text-sm text-slate-500">{item.status}</p>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <Badge tone={item.priority === "high" ? "red" : "green"}>
                {item.priority}
              </Badge>
              <Badge>{item.wait}</Badge>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EncounterScreen({
  role,
  setStatusIndex,
}: {
  role: Role;
  setStatusIndex: (index: number) => void;
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Patient context</h2>
        <dl className="mt-5 space-y-3">
          {Object.entries(samplePatient).map(([key, value]) => (
            <div className="rounded-2xl bg-slate-50 p-4" key={key}>
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                {key}
              </dt>
              <dd className="mt-1 font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">
              {role === "patient" ? "Waiting room" : "Consultation workspace"}
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              เภสัชกรต้องยืนยันตัวตนผู้ป่วย 2 identifiers
              และแสดงชื่อ/เลขใบประกอบวิชาชีพก่อนเริ่ม consult
            </p>
          </div>
          <Badge tone="green">Consent completed</Badge>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {[
            ["Subjective", "ไอ เจ็บคอ 2 วัน ไม่มีไข้สูง"],
            ["Assessment", "Likely common cold, no emergency red flag"],
            ["Plan", "Non-drug advice + symptomatic treatment + day 3 follow-up"],
          ].map(([title, body]) => (
            <div className="rounded-2xl bg-slate-50 p-4" key={title}>
              <p className="font-semibold">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white"
            onClick={() => setStatusIndex(7)}
            type="button"
          >
            Complete counselling
          </button>
          <button
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700"
            onClick={() => setStatusIndex(11)}
            type="button"
          >
            Refer / close
          </button>
        </div>
      </section>
    </div>
  );
}

function PrescriptionScreen() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Prescription verification</h2>
        <div className="mt-5 space-y-3">
          {[
            ["source_type", "QR token"],
            ["external_prescription_id", "RX-HOSP-77821"],
            ["verification_status", "verified"],
            ["fulfillment_status", "not_started"],
            ["prescriber", "รพ.ตัวอย่าง · นพ.ทดสอบ"],
          ].map(([label, value]) => (
            <div
              className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
              key={label}
            >
              <span className="text-sm text-slate-500">{label}</span>
              <span className="text-sm font-semibold">{value}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">Medication safety checks</h2>
        <div className="mt-5 space-y-3">
          {safetyAlerts.map((alert) => (
            <div className="rounded-2xl bg-slate-50 p-4" key={alert.type}>
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{alert.type}</p>
                <Badge tone={alert.severity === "high" ? "red" : "green"}>
                  {alert.severity}
                </Badge>
              </div>
              <p className="mt-2 text-sm text-slate-700">{alert.result}</p>
              <p className="mt-1 text-sm text-slate-500">{alert.action}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FulfillmentScreen() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold">Pharmacy fulfillment</h2>
      <p className="mt-2 text-sm leading-7 text-slate-600">
        อ้างอิง pharmacy fulfillment and delivery flow:
        hold หาก counselling ยังไม่ complete, final check, label,
        fulfillment method และ chain of custody
      </p>
      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {dispensingTimeline.map((step, index) => (
          <div
            className={cx(
              "rounded-2xl border p-4",
              index < 5
                ? "border-emerald-200 bg-emerald-50"
                : "border-slate-200 bg-slate-50",
            )}
            key={step}
          >
            <p className="text-xs font-semibold text-slate-500">
              Step {index + 1}
            </p>
            <p className="mt-2 font-semibold">{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FollowUpScreen() {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold">Follow-up task</h2>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {[
          ["Method", "Automated message + pharmacist call if worse"],
          ["Patient outcome", "อาการดีขึ้นเล็กน้อย ไม่มี ADR"],
          ["Next action", "Close case or extend follow-up"],
        ].map(([title, body]) => (
          <div className="rounded-2xl bg-slate-50 p-5" key={title}>
            <p className="font-semibold">{title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ClaimsScreen({ role }: { role: Role }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold">
        {role === "payer" ? "Claim review" : "Claim-ready data"}
      </h2>
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
        {claimRows.map(([label, amount, status]) => (
          <div
            className="grid gap-3 border-b border-slate-200 p-4 last:border-0 sm:grid-cols-[1fr_auto_auto]"
            key={label}
          >
            <p className="font-semibold">{label}</p>
            <p>{amount}</p>
            <Badge tone={status === "claimable" ? "green" : "neutral"}>
              {status}
            </Badge>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-slate-950 p-4 text-sm leading-7 text-slate-200">
        Minimum dataset: patient identifier, service type, provider identifier,
        pharmacy identifier, medication dispensed, consultation note reference,
        follow-up status และ claim amount
      </div>
    </section>
  );
}

function AuditScreen({ role }: { role: Role }) {
  const events = [
    ["login", "User authenticated and /me loaded"],
    ["identity_verification", "Patient identifiers confirmed"],
    ["consent", "Consent version 1.0 granted"],
    ["consultation", "Clinical note saved"],
    ["safety_check", "Medication safety alerts generated"],
    ["dispensing", "Dispensing decision recorded"],
    ["claim_submission", "Claim-ready data generated"],
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Audit log viewer</h2>
          <p className="mt-2 text-sm text-slate-600">
            {role === "platform_admin"
              ? "Admin เห็น audit trail แบบค้นหาได้"
              : "Role นี้เห็น audit เฉพาะที่เกี่ยวข้องกับตนเอง"}
          </p>
        </div>
        <Badge>audit_logs</Badge>
      </div>
      <div className="mt-6 space-y-3">
        {events.map(([action, detail], index) => (
          <div
            className="grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-[150px_1fr_auto]"
            key={action}
          >
            <code className="text-sm font-semibold text-teal-700">{action}</code>
            <p className="text-sm text-slate-700">{detail}</p>
            <p className="text-xs text-slate-500">
              2026-06-06 10:{String(12 + index).padStart(2, "0")}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
