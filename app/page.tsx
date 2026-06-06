import Link from "next/link";

const principles = [
  {
    title: "Patient safety first",
    body: "ออกแบบเพื่อป้องกันการใช้ยาไม่เหมาะสม มากกว่ามุ่งเพิ่มยอด dispensing",
  },
  {
    title: "Pharmacist accountability",
    body: "ทุกบริการระบุตัวตนเภสัชกร ใบประกอบวิชาชีพ สถานที่ปฏิบัติงาน และ clinical decision",
  },
  {
    title: "Structured care",
    body: "ไม่ใช่ casual chat แต่เป็น workflow วิชาชีพตั้งแต่ซักประวัติ ประเมิน ให้คำปรึกษา ส่งต่อ และติดตามผล",
  },
  {
    title: "Interoperability by design",
    body: "โครงสร้างข้อมูลพร้อมเชื่อมโรงพยาบาล payer ระบบประกันสุขภาพ และ FHIR-based medication record",
  },
];

const users = [
  "Patient",
  "Pharmacist",
  "Pharmacy",
  "Hospital / Clinic",
  "Payer / Insurance Fund",
  "Regulator / Admin",
  "Caregiver / Assisted User",
];

const lanes = [
  {
    label: "Lane A",
    title: "Hospital-linked Telepharmacy",
    body: "รับใบสั่งยาจากโรงพยาบาล ตรวจสอบโดยเภสัชกร ให้ counselling จ่ายยา จัดส่งหรือรับที่ร้าน และติดตาม outcome",
  },
  {
    label: "Lane B",
    title: "Pharmacist-led Common Illness",
    body: "อาการเจ็บป่วยเล็กน้อยตาม protocol พร้อม structured triage, red flag screening และ follow-up เช่น day 3",
  },
  {
    label: "Lane C",
    title: "Prescription Portability",
    body: "ผู้ป่วยอัปโหลดหรือ import prescription แล้วเลือกร้านยาที่พร้อม fulfillment ตาม availability, quantity, price และเวลา",
  },
  {
    label: "Lane D",
    title: "Assisted Telepharmacy",
    body: "รองรับผู้สูงอายุ ผู้ป่วยติดบ้านติดเตียง พื้นที่ remote และการช่วยเหลือโดย caregiver, อสม., Health Rider หรือ staff",
  },
];

const mvpCapabilities = [
  "Patient onboarding และ identity verification",
  "Pharmacist credential verification",
  "Structured telepharmacy consultation",
  "Prescription / medication counselling documentation",
  "Follow-up และ basic reporting",
];

const workflow = [
  "Patient identity",
  "Consent",
  "Service selection",
  "Clinical intake",
  "Red flag screening",
  "Pharmacist consult",
  "Medication review",
  "Dispensing / referral",
  "Delivery / pick-up",
  "Follow-up",
  "Claim / reporting",
];

const modules = [
  "Registration & ID verification",
  "Credentialing",
  "Consent & PDPA",
  "Health profile",
  "Queue & scheduling",
  "Clinical triage",
  "Teleconsultation",
  "Prescription management",
  "Drug safety support",
  "Dispensing & logistics",
  "Follow-up & outcomes",
  "Audit & reporting",
];

const uxRequirements = [
  {
    role: "Patient UX",
    items: ["ภาษาไทยเป็น default", "font ใหญ่ contrast ชัด ปุ่มใหญ่", "flow สั้นสำหรับ common illness", "fallback หาก video call ไม่สำเร็จ"],
  },
  {
    role: "Pharmacist UX",
    items: ["ข้อมูลสำคัญครบในหน้า consult เดียว", "structured note template", "red flag checklist", "medication safety alert"],
  },
  {
    role: "Pharmacy Admin UX",
    items: ["queue และ prescription pending verification", "order fulfillment", "delivery status", "claim status และ roster"],
  },
];

const phases = [
  {
    title: "Phase 1",
    subtitle: "Safe Teleconsultation MVP",
    body: "registration, credential, consent, consult, prescription upload, counselling note, dispensing record, follow-up และ dashboard",
  },
  {
    title: "Phase 2",
    subtitle: "Operational Telepharmacy",
    body: "e-prescription token, drug safety engine, delivery tracking, pharmacy queue, claim module, referral และ LINE/SMS",
  },
  {
    title: "Phase 3",
    subtitle: "National-scale Integration",
    body: "FHIR-compatible data layer, payer integration, hospital integration, digital ID และ national dashboard",
  },
  {
    title: "Phase 4",
    subtitle: "Advanced Clinical Telepharmacy",
    body: "remote monitoring, collaborative practice, protocol-based medication titration และ outcome-based reimbursement",
  },
];

const acceptance = [
  "ผู้ป่วยลงทะเบียน ยืนยันตัวตน ให้ consent และเริ่ม consult ได้",
  "ผู้ป่วยเห็นชื่อและเลขใบประกอบวิชาชีพของเภสัชกรก่อนรับบริการ",
  "เภสัชกรใช้ structured workflow เพื่อประเมิน ให้คำปรึกษา และบันทึกผลได้",
  "ระบบบันทึก prescription, dispensing decision, medication instruction และ follow-up outcome ได้",
  "มี audit trail และแยก role ผู้ป่วย เภสัชกร ร้านยา และ admin ชัดเจน",
];

const pilotCases = [
  "Common illness ในร้านยาที่ผ่านมาตรฐาน",
  "Refill ยาโรคเรื้อรังที่ stable แล้ว",
  "Hospital prescription counselling + home delivery",
  "Post-discharge medication counselling",
  "Follow-up หลังได้รับยาใหม่",
];

function SectionHeader({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {body ? (
        <p className="mt-4 text-lg leading-8 text-slate-600">{body}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6fbfa] text-slate-950">
      <section className="relative px-6 py-8 sm:px-10 lg:px-16">
        <div className="absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(circle_at_top_left,#ccfbf1,transparent_34%),linear-gradient(135deg,#ecfeff_0%,#ffffff_44%,#f0fdfa_100%)]" />
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/80 px-5 py-3 shadow-sm backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-teal-700 text-lg font-bold text-white">
              Rx
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">
                Thailand Telepharmacy Platform
              </p>
              <p className="text-xs text-slate-500">
                Pharmaceutical care, not e-commerce
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Link
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-800 transition hover:border-teal-300 hover:text-teal-800"
              href="/app-prototype"
            >
              App prototype
            </Link>
            <Link
              className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-800 transition hover:border-teal-300 hover:text-teal-800"
              href="/prototype"
            >
              Workflow
            </Link>
            <a
              className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
              href="#pilot"
            >
              ดูแนวทาง pilot
            </a>
          </div>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div>
            <p className="inline-flex rounded-full border border-teal-200 bg-white px-4 py-2 text-sm font-semibold text-teal-800 shadow-sm">
              แพลตฟอร์ม Telepharmacy สำหรับบริบทประเทศไทย
            </p>
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              เข้าถึงเภสัชกรได้สะดวกขึ้น โดยยังคุมความปลอดภัยด้านยาได้จริง
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-600">
              ระบบนี้ไม่ใช่ “ขายยาออนไลน์” แต่เป็น digital care platform
              สำหรับบริการ pharmaceutical care ทางไกลที่ตรวจสอบได้
              เชื่อมโยงบริการสุขภาพ และรองรับการทำงานของเภสัชกร ร้านยา
              โรงพยาบาล payer และผู้ป่วยที่มี digital literacy แตกต่างกัน
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                className="rounded-full bg-slate-950 px-7 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:bg-teal-800"
                href="/app-prototype"
              >
                เปิด App prototype
              </Link>
              <Link
                className="rounded-full border border-slate-300 bg-white px-7 py-3 text-center text-sm font-semibold text-slate-800 transition hover:border-teal-400 hover:text-teal-800"
                href="/prototype"
              >
                Workflow prototype
              </Link>
              <a
                className="rounded-full bg-teal-700 px-7 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-teal-700/20 transition hover:bg-teal-800"
                href="#workflow"
              >
                ดู workflow หลัก
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white bg-white/90 p-5 shadow-2xl shadow-teal-900/10 backdrop-blur">
            <div className="rounded-[1.5rem] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm text-teal-200">Live care queue</p>
                  <p className="text-2xl font-semibold">Safe consult board</p>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-200">
                  Pharmacist online
                </span>
              </div>
              <div className="mt-5 grid gap-3">
                {[
                  ["Identity", "2 identifiers confirmed"],
                  ["Consent", "PDPA + assisted mode recorded"],
                  ["Safety", "No red flag, allergy checked"],
                  ["Outcome", "Counselling + day 3 follow-up"],
                ].map(([title, status]) => (
                  <div
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    key={title}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-semibold">{title}</p>
                      <span className="text-xs text-teal-100">{status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ["99.5%", "MVP uptime target"],
                ["4", "service lanes"],
                ["50+", "functional requirements"],
              ].map(([value, label]) => (
                <div className="rounded-2xl bg-teal-50 p-4" key={label}>
                  <p className="text-2xl font-semibold text-teal-800">
                    {value}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Core principles"
            title="หลักการออกแบบที่ต้องมาก่อน feature"
            body="แพลตฟอร์มต้องคุมคุณภาพบริการจาก workflow และข้อมูลที่ตรวจสอบได้ ไม่ปล่อยให้บริการขึ้นกับการแชทแบบไม่เป็นระบบ"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <article
                className="rounded-3xl border border-teal-100 bg-white p-6 shadow-sm"
                key={principle.title}
              >
                <h3 className="text-lg font-semibold text-slate-950">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {principle.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
              Users
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              ผู้ใช้งานหลักของระบบ
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              ระบบต้องรองรับทั้งบริการจากโรงพยาบาล ร้านยา เภสัชกรอิสระ
              ระบบประกันสุขภาพ ผู้ป่วย และผู้ช่วยใช้งานในพื้นที่จริง
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {users.map((user) => (
              <div
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 font-semibold text-slate-800"
                key={user}
              >
                {user}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Service lanes"
            title="4 เส้นทางบริการที่ต้องรองรับ"
            body="แต่ละ lane มี workflow และความเสี่ยงต่างกัน จึงต้องออกแบบให้แยก service type, triage, counselling, dispensing และ follow-up ได้ชัดเจน"
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {lanes.map((lane) => (
              <article
                className="rounded-3xl border border-teal-100 bg-white p-6 shadow-sm"
                key={lane.label}
              >
                <p className="text-sm font-semibold text-teal-700">
                  {lane.label}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{lane.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {lane.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="bg-slate-950 px-6 py-20 text-white sm:px-10 lg:px-16"
        id="mvp"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-300">
              MVP scope
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              เริ่มจาก Safe Teleconsultation MVP ไม่ใช่ marketplace ขายยา
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              MVP ต้องพิสูจน์ว่า clinical workflow, credential, consent,
              documentation และ follow-up ใช้งานได้จริง ก่อนขยายไปยัง claim,
              integration และ national-scale interoperability
            </p>
          </div>
          <div className="grid gap-3">
            {mvpCapabilities.map((capability, index) => (
              <div
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
                key={capability}
              >
                <span className="mr-3 inline-flex size-8 items-center justify-center rounded-full bg-teal-400 text-sm font-bold text-slate-950">
                  {index + 1}
                </span>
                <span className="font-semibold">{capability}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 lg:px-16" id="workflow">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Clinical workflow"
            title="End-to-end care flow ที่ตรวจสอบย้อนหลังได้"
            body="ตั้งแต่ identity ไปจนถึง claim/reporting ทุกขั้นต้องมีข้อมูลเพียงพอสำหรับ safety, accountability, reimbursement และ audit"
          />
          <div className="mt-12 grid gap-3 md:grid-cols-3 lg:grid-cols-6">
            {workflow.map((step, index) => (
              <div
                className="relative rounded-2xl border border-slate-200 bg-slate-50 p-4"
                key={step}
              >
                <p className="text-xs font-semibold text-teal-700">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Platform modules"
            title="ระบบย่อยที่ homepage นี้สรุปจาก requirements"
            body="หน้าแรกสื่อสารภาพรวมของ platform capability โดยไม่สร้าง feature จริงใน MVP landing page นี้"
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {modules.map((module) => (
              <div
                className="rounded-2xl border border-teal-100 bg-white px-5 py-4 text-sm font-semibold text-slate-800 shadow-sm"
                key={module}
              >
                {module}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
              Safety & compliance
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Clinical safety, PDPA และ audit trail เป็นข้อกำหนดหลัก
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              ระบบต้องเข้ารหัสข้อมูลสุขภาพ มี role-based access control,
              session timeout, consent management, data minimization และ
              audit log สำหรับเหตุการณ์สำคัญ เช่น consult, prescription,
              alert override, dispensing, delivery และ claim submission
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Allergy, drug interaction, duplicate therapy และ contraindication checking",
              "High-risk / restricted medication rules พร้อม override documentation",
              "Referral pathway เมื่อพบ red flag หรืออาการเกินขอบเขต",
              "ข้อมูลพร้อม map ไปยัง HL7 FHIR ในอนาคต",
            ].map((item) => (
              <div
                className="rounded-3xl bg-teal-50 p-6 text-sm font-semibold leading-7 text-teal-950"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="UX requirements"
            title="ออกแบบให้ใช้งานได้จริงในบริบทไทย"
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {uxRequirements.map((group) => (
              <article
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                key={group.role}
              >
                <h3 className="text-xl font-semibold">{group.role}</h3>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                  {group.items.map((item) => (
                    <li className="flex gap-3" key={item}>
                      <span className="mt-2 size-2 shrink-0 rounded-full bg-teal-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Roadmap"
            title="Suggested development phases"
            body="ลำดับการพัฒนาควรลดความเสี่ยงทางคลินิกก่อน แล้วค่อยขยายสู่ operation, integration และ advanced clinical services"
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {phases.map((phase) => (
              <article
                className="rounded-3xl border border-slate-200 bg-slate-50 p-6"
                key={phase.title}
              >
                <p className="text-sm font-semibold text-teal-700">
                  {phase.title}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{phase.subtitle}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {phase.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-slate-950 p-8 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-red-300">
              Critical risks
            </p>
            <h2 className="mt-3 text-3xl font-semibold">
              สิ่งที่ต้องไม่พลาดในการออกแบบ
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
              {[
                "ถ้าออกแบบเหมือน e-commerce จะเสี่ยงทางกฎหมายและลดคุณค่าทางวิชาชีพ",
                "ถ้าไม่มี structured workflow คุณภาพบริการจะขึ้นกับตัวบุคคลมากเกินไป",
                "ถ้าไม่มี payment module และ interoperability ระบบอาจ scale ไม่ได้",
                "ถ้าไม่มี assisted mode จะไม่ตอบโจทย์ผู้สูงอายุและพื้นที่ห่างไกล",
                "ถ้าไม่มี audit trail จะกำกับคุณภาพและจัดการข้อร้องเรียนได้ยาก",
              ].map((risk) => (
                <li className="flex gap-3" key={risk}>
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-red-300" />
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-[2rem] border border-teal-100 bg-white p-8 shadow-sm"
            id="pilot"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
              Recommended first pilot
            </p>
            <h2 className="mt-3 text-3xl font-semibold">
              เริ่มจาก use case ความเสี่ยงปานกลาง ควบคุมง่าย และมี value ชัดเจน
            </h2>
            <div className="mt-6 grid gap-3">
              {pilotCases.map((pilot) => (
                <div
                  className="rounded-2xl bg-teal-50 px-5 py-4 text-sm font-semibold text-teal-950"
                  key={pilot}
                >
                  {pilot}
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-950">
              ไม่ควรเริ่ม pilot จาก high-risk drugs, controlled drugs,
              complex oncology, pediatric high-risk cases หรือเคสที่ต้อง
              physical examination อย่างชัดเจน
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-20 text-white sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-300">
              MVP acceptance
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              เกณฑ์พร้อม pilot
            </h2>
          </div>
          <div className="grid gap-3">
            {acceptance.map((item) => (
              <div
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm font-semibold leading-7 text-slate-100"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-[#f6fbfa] px-6 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Thailand Telepharmacy Platform Requirements Homepage</p>
          <p>Safety · Accountability · Interoperability · Thai context readiness</p>
        </div>
      </footer>
    </main>
  );
}
