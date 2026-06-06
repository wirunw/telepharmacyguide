"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Role = "patient" | "pharmacist" | "pharmacy" | "admin";
type ServiceLane = "hospital" | "common" | "portable" | "assisted";

const roles: Array<{ id: Role; label: string; detail: string }> = [
  {
    id: "patient",
    label: "Patient",
    detail: "เลือกบริการ ยืนยันตัวตน ให้ consent และเริ่ม consult",
  },
  {
    id: "pharmacist",
    label: "Pharmacist",
    detail: "ประเมินเคส ตรวจ safety ให้คำปรึกษา และบันทึก outcome",
  },
  {
    id: "pharmacy",
    label: "Pharmacy",
    detail: "จัดการ queue, dispensing, delivery และ claim readiness",
  },
  {
    id: "admin",
    label: "Admin",
    detail: "ดูคุณภาพบริการ audit trail และตัวชี้วัด pilot",
  },
];

const lanes: Array<{
  id: ServiceLane;
  name: string;
  title: string;
  summary: string;
  nextStep: string;
}> = [
  {
    id: "hospital",
    name: "Lane A",
    title: "Hospital-linked Telepharmacy",
    summary: "นำใบสั่งยาจากโรงพยาบาลเข้าสู่ consult และ fulfillment",
    nextStep: "อัปโหลด prescription หรือสแกน QR/token จากโรงพยาบาล",
  },
  {
    id: "common",
    name: "Lane B",
    title: "Common Illness",
    summary: "คัดกรองอาการเบื้องต้นด้วย structured triage และ red flags",
    nextStep: "ตอบ intake form และให้เภสัชกรประเมินตาม protocol",
  },
  {
    id: "portable",
    name: "Lane C",
    title: "Prescription Portability",
    summary: "เลือกร้านยาที่พร้อมจ่ายยา ราคาเหมาะสม และ fulfillment ได้เร็ว",
    nextStep: "เปรียบเทียบ availability, price และเวลารับยา",
  },
  {
    id: "assisted",
    name: "Lane D",
    title: "Assisted Telepharmacy",
    summary: "รองรับ caregiver, อสม., Health Rider หรือเจ้าหน้าที่ช่วยใช้งาน",
    nextStep: "บันทึกผู้ช่วย บทบาท ความสัมพันธ์ และ consent จากผู้ป่วย",
  },
];

const patientSteps = [
  "ยืนยันตัวตนด้วย OTP",
  "ให้ consent ตาม PDPA",
  "เลือก service lane",
  "กรอก clinical intake",
  "ตรวจ red flag",
  "รอเภสัชกรรับ consult",
];

const triageQuestions = [
  "มีอาการหายใจลำบาก เจ็บหน้าอก หรือซึมลงหรือไม่",
  "มีไข้สูงต่อเนื่องหรือสัญญาณ dehydration หรือไม่",
  "มีประวัติแพ้ยา ตั้งครรภ์ ให้นมบุตร หรือโรคประจำตัวสำคัญหรือไม่",
];

const queueCases = [
  {
    id: "ENC-1048",
    patient: "คุณสมใจ ว.",
    lane: "Common Illness",
    symptom: "ไอ เจ็บคอ 2 วัน",
    risk: "No red flag",
    status: "Ready for consult",
    wait: "04:12",
  },
  {
    id: "ENC-1049",
    patient: "คุณอนันต์ ก.",
    lane: "Hospital Refill",
    symptom: "Hypertension refill",
    risk: "Allergy review needed",
    status: "Prescription review",
    wait: "08:35",
  },
  {
    id: "ENC-1050",
    patient: "คุณมาลี พ.",
    lane: "Assisted",
    symptom: "Follow-up หลังเริ่มยาใหม่",
    risk: "Caregiver present",
    status: "Follow-up due",
    wait: "12:08",
  },
];

const medicationChecks = [
  { label: "Allergy", status: "ผ่าน", tone: "safe" },
  { label: "Drug interaction", status: "ต้องตรวจซ้ำ", tone: "warn" },
  { label: "Duplicate therapy", status: "ไม่พบ", tone: "safe" },
  { label: "Contraindication", status: "ไม่พบ", tone: "safe" },
];

const fulfillmentItems = [
  {
    title: "Pack medication",
    detail: "บันทึกผู้แพ็ก ผู้ตรวจสอบ lot/batch และ expiry เมื่อจำเป็น",
    done: true,
  },
  {
    title: "Counselling complete",
    detail: "ไม่อนุญาต delivery complete ก่อน counselling เสร็จ",
    done: true,
  },
  {
    title: "Delivery handoff",
    detail: "บันทึก rider, proof of delivery และ chain of custody",
    done: false,
  },
  {
    title: "Claim draft",
    detail: "แยก service fee, medication cost, delivery fee และ co-payment",
    done: false,
  },
];

const metrics = [
  ["128", "encounters"],
  ["92%", "completion rate"],
  ["11 min", "avg wait"],
  ["7.8%", "referral rate"],
  ["84%", "follow-up complete"],
  ["3", "ADR reports"],
];

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Pill({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "safe" | "warn" | "danger";
}) {
  return (
    <span
      className={cx(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
        tone === "default" && "bg-slate-100 text-slate-700",
        tone === "safe" && "bg-emerald-100 text-emerald-800",
        tone === "warn" && "bg-amber-100 text-amber-800",
        tone === "danger" && "bg-red-100 text-red-800",
      )}
    >
      {children}
    </span>
  );
}

export default function PrototypeApp() {
  const [activeRole, setActiveRole] = useState<Role>("patient");
  const [selectedLane, setSelectedLane] = useState<ServiceLane>("common");
  const [activeStep, setActiveStep] = useState(2);
  const [redFlagAnswers, setRedFlagAnswers] = useState<Record<number, boolean>>(
    {},
  );
  const selectedLaneData = lanes.find((lane) => lane.id === selectedLane);
  const hasRedFlag = useMemo(
    () => Object.values(redFlagAnswers).some(Boolean),
    [redFlagAnswers],
  );

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <header className="border-b border-slate-200 bg-white/90 px-5 py-4 backdrop-blur lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Link className="text-sm font-semibold text-teal-700" href="/">
              ← กลับหน้า Home
            </Link>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Thailand Telepharmacy Platform Prototype
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Clickable mockup สำหรับ pilot workflow: identity → consent →
              intake → consult → dispensing/referral → follow-up → reporting
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Pill tone="safe">Static prototype</Pill>
            <Pill>ไม่มีข้อมูลผู้ป่วยจริง</Pill>
            <Pill>Vercel-ready</Pill>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[280px_1fr] lg:px-10">
        <aside className="space-y-4">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Role switcher
            </p>
            <div className="mt-4 grid gap-2">
              {roles.map((role) => (
                <button
                  className={cx(
                    "rounded-2xl border p-4 text-left transition",
                    activeRole === role.id
                      ? "border-teal-500 bg-teal-50 text-teal-950"
                      : "border-slate-200 bg-white text-slate-700 hover:border-teal-200",
                  )}
                  key={role.id}
                  onClick={() => setActiveRole(role.id)}
                  type="button"
                >
                  <span className="font-semibold">{role.label}</span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {role.detail}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-950 p-5 text-white shadow-sm">
            <p className="text-sm font-semibold text-teal-200">
              Prototype scope
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <li>• Mock UI เท่านั้น ยังไม่มี auth/database</li>
              <li>• จำลอง clinical workflow และ operational queue</li>
              <li>• ใช้ข้อมูลตัวอย่าง ไม่ใช่ medical advice</li>
            </ul>
          </div>
        </aside>

        <div className="space-y-5">
          <OverviewPanel
            activeRole={activeRole}
            hasRedFlag={hasRedFlag}
            selectedLaneData={selectedLaneData}
          />

          {activeRole === "patient" ? (
            <PatientPanel
              activeStep={activeStep}
              redFlagAnswers={redFlagAnswers}
              selectedLane={selectedLane}
              setActiveStep={setActiveStep}
              setRedFlagAnswers={setRedFlagAnswers}
              setSelectedLane={setSelectedLane}
            />
          ) : null}

          {activeRole === "pharmacist" ? <PharmacistPanel /> : null}
          {activeRole === "pharmacy" ? <PharmacyPanel /> : null}
          {activeRole === "admin" ? <AdminPanel /> : null}
        </div>
      </section>
    </main>
  );
}

function OverviewPanel({
  activeRole,
  hasRedFlag,
  selectedLaneData,
}: {
  activeRole: Role;
  hasRedFlag: boolean;
  selectedLaneData:
    | {
        name: string;
        title: string;
        summary: string;
        nextStep: string;
      }
    | undefined;
}) {
  return (
    <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
              Current workspace
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">
              {roles.find((role) => role.id === activeRole)?.label} prototype
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Prototype นี้แสดงหน้าจอสำคัญของระบบจริงในระดับ pilot:
              มีการแยกบทบาทผู้ใช้ แสดง safety checkpoints
              และบันทึกข้อมูลที่จำเป็นต่อ audit, claim และ quality monitoring
            </p>
          </div>
          <Pill tone={hasRedFlag ? "danger" : "safe"}>
            {hasRedFlag ? "Referral recommended" : "No active red flag"}
          </Pill>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {["Identity", "Consent", "Clinical note", "Audit trail"].map(
            (item) => (
              <div className="rounded-2xl bg-slate-50 p-4" key={item}>
                <p className="text-xs text-slate-500">Checkpoint</p>
                <p className="mt-1 font-semibold">{item}</p>
              </div>
            ),
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-teal-100 bg-teal-50 p-6 shadow-sm">
        <p className="text-sm font-semibold text-teal-800">
          Selected service lane
        </p>
        <h3 className="mt-2 text-2xl font-semibold">
          {selectedLaneData?.name}: {selectedLaneData?.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-teal-950">
          {selectedLaneData?.summary}
        </p>
        <div className="mt-5 rounded-2xl bg-white p-4 text-sm leading-7 text-slate-700">
          <span className="font-semibold text-slate-950">Next action: </span>
          {selectedLaneData?.nextStep}
        </div>
      </div>
    </section>
  );
}

function PatientPanel({
  activeStep,
  redFlagAnswers,
  selectedLane,
  setActiveStep,
  setRedFlagAnswers,
  setSelectedLane,
}: {
  activeStep: number;
  redFlagAnswers: Record<number, boolean>;
  selectedLane: ServiceLane;
  setActiveStep: (step: number) => void;
  setRedFlagAnswers: (answers: Record<number, boolean>) => void;
  setSelectedLane: (lane: ServiceLane) => void;
}) {
  return (
    <section className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Patient flow
        </p>
        <h2 className="mt-3 text-2xl font-semibold">
          เริ่มบริการ Telepharmacy
        </h2>
        <div className="mt-6 space-y-3">
          {patientSteps.map((step, index) => (
            <button
              className={cx(
                "flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition",
                activeStep === index
                  ? "border-teal-500 bg-teal-50"
                  : index < activeStep
                    ? "border-emerald-200 bg-emerald-50"
                    : "border-slate-200 bg-white hover:border-teal-200",
              )}
              key={step}
              onClick={() => setActiveStep(index)}
              type="button"
            >
              <span
                className={cx(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                  index <= activeStep
                    ? "bg-teal-700 text-white"
                    : "bg-slate-200 text-slate-500",
                )}
              >
                {index + 1}
              </span>
              <span className="font-semibold">{step}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Intake simulator
        </p>
        <h2 className="mt-3 text-2xl font-semibold">
          เลือกบริการและคัดกรอง red flags
        </h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {lanes.map((lane) => (
            <button
              className={cx(
                "rounded-2xl border p-4 text-left transition",
                selectedLane === lane.id
                  ? "border-teal-500 bg-teal-50"
                  : "border-slate-200 bg-slate-50 hover:border-teal-200",
              )}
              key={lane.id}
              onClick={() => setSelectedLane(lane.id)}
              type="button"
            >
              <p className="text-xs font-semibold text-teal-700">{lane.name}</p>
              <p className="mt-1 font-semibold">{lane.title}</p>
              <p className="mt-2 text-xs leading-5 text-slate-500">
                {lane.summary}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-6 rounded-3xl bg-slate-50 p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold">Red flag checklist</h3>
            <Pill
              tone={
                Object.values(redFlagAnswers).some(Boolean) ? "danger" : "safe"
              }
            >
              {Object.values(redFlagAnswers).some(Boolean)
                ? "ต้องส่งต่อ"
                : "ประเมินต่อได้"}
            </Pill>
          </div>
          <div className="mt-4 space-y-3">
            {triageQuestions.map((question, index) => (
              <div
                className="flex flex-col gap-3 rounded-2xl bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                key={question}
              >
                <p className="text-sm leading-6 text-slate-700">{question}</p>
                <div className="flex gap-2">
                  {[false, true].map((answer) => (
                    <button
                      className={cx(
                        "rounded-full px-4 py-2 text-xs font-semibold",
                        redFlagAnswers[index] === answer
                          ? answer
                            ? "bg-red-600 text-white"
                            : "bg-emerald-600 text-white"
                          : "bg-slate-100 text-slate-600",
                      )}
                      key={String(answer)}
                      onClick={() =>
                        setRedFlagAnswers({
                          ...redFlagAnswers,
                          [index]: answer,
                        })
                      }
                      type="button"
                    >
                      {answer ? "ใช่" : "ไม่ใช่"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PharmacistPanel() {
  const activeCase = queueCases[0];

  return (
    <section className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Consult queue
        </p>
        <h2 className="mt-3 text-2xl font-semibold">เคสที่รอเภสัชกร</h2>
        <div className="mt-6 space-y-3">
          {queueCases.map((item) => (
            <article
              className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              key={item.id}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">{item.patient}</p>
                <Pill>{item.wait}</Pill>
              </div>
              <p className="mt-1 text-xs text-slate-500">{item.id}</p>
              <p className="mt-3 text-sm text-slate-700">{item.symptom}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Pill>{item.lane}</Pill>
                <Pill tone={item.risk.includes("No") ? "safe" : "warn"}>
                  {item.risk}
                </Pill>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
              Consult workspace
            </p>
            <h2 className="mt-3 text-2xl font-semibold">
              {activeCase.patient} · {activeCase.symptom}
            </h2>
          </div>
          <Pill tone="safe">License verified</Pill>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-5">
            <h3 className="font-semibold">Patient snapshot</h3>
            <dl className="mt-4 grid gap-3 text-sm">
              {[
                ["Identifiers", "ชื่อ + วันเกิด ยืนยันแล้ว"],
                ["Allergy", "แพ้ penicillin"],
                ["Current meds", "Amlodipine, Metformin"],
                ["Channel", "Video call พร้อม fallback phone"],
              ].map(([label, value]) => (
                <div className="flex justify-between gap-4" key={label}>
                  <dt className="text-slate-500">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <h3 className="font-semibold">Drug safety</h3>
            <div className="mt-4 grid gap-3">
              {medicationChecks.map((check) => (
                <div
                  className="flex items-center justify-between rounded-xl bg-white px-4 py-3"
                  key={check.label}
                >
                  <span className="text-sm font-semibold">{check.label}</span>
                  <Pill tone={check.tone === "warn" ? "warn" : "safe"}>
                    {check.status}
                  </Pill>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {[
            ["Assessment", "Common cold, no emergency red flag"],
            ["Recommendation", "Non-drug care + symptomatic treatment"],
            ["Follow-up", "Day 3 self-report, call if worse"],
          ].map(([title, body]) => (
            <div className="rounded-2xl border border-slate-200 p-4" key={title}>
              <p className="font-semibold">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PharmacyPanel() {
  return (
    <section className="grid gap-5 xl:grid-cols-[1fr_1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Fulfillment board
        </p>
        <h2 className="mt-3 text-2xl font-semibold">
          Dispensing และ delivery readiness
        </h2>
        <div className="mt-6 space-y-3">
          {fulfillmentItems.map((item) => (
            <article
              className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4"
              key={item.title}
            >
              <div
                className={cx(
                  "mt-1 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                  item.done
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-300 text-slate-600",
                )}
              >
                {item.done ? "✓" : "•"}
              </div>
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Claim preview
        </p>
        <h2 className="mt-3 text-2xl font-semibold">
          แยกรายการค่าใช้จ่ายสำหรับ payer
        </h2>
        <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
          {[
            ["Professional service fee", "120 THB"],
            ["Medication cost", "86 THB"],
            ["Delivery fee", "45 THB"],
            ["Patient co-payment", "0 THB"],
            ["Claimable amount", "251 THB"],
          ].map(([label, value]) => (
            <div
              className="flex justify-between border-b border-white/10 py-3 text-sm last:border-0"
              key={label}
            >
              <span className="text-slate-300">{label}</span>
              <span className="font-semibold">{value}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-2xl bg-amber-50 p-4 text-sm leading-7 text-amber-950">
          Prototype นี้แสดง claim readiness เท่านั้น ยังไม่เชื่อม NHSO,
          Social Security หรือ private insurance จริง
        </p>
      </div>
    </section>
  );
}

function AdminPanel() {
  return (
    <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Quality dashboard
        </p>
        <h2 className="mt-3 text-2xl font-semibold">Pilot monitoring</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map(([value, label]) => (
            <div className="rounded-2xl bg-slate-50 p-5" key={label}>
              <p className="text-3xl font-semibold text-teal-800">{value}</p>
              <p className="mt-1 text-sm text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
          Audit trail
        </p>
        <h2 className="mt-3 text-2xl font-semibold">
          เหตุการณ์สำคัญที่ต้องตรวจสอบย้อนหลังได้
        </h2>
        <div className="mt-6 space-y-3">
          {[
            "Identity verification completed",
            "Consent version 1.0 accepted",
            "Pharmacist opened clinical note",
            "Drug interaction alert reviewed",
            "Dispensing decision recorded",
            "Follow-up task scheduled",
          ].map((event, index) => (
            <div
              className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
              key={event}
            >
              <span className="text-sm font-semibold">{event}</span>
              <span className="text-xs text-slate-500">
                10:{String(12 + index).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
