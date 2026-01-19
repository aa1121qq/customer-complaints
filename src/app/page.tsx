"use client";

import React, { useMemo, useState } from "react";

type FormType = "branch" | "product" | "order";

const DISCOUNT_CODE = "QASR10"; // غيّره للكود النهائي

const complaintKinds = [
  "خدمة العملاء",
  "تأخير",
  "جودة",
  "سلوك موظف",
  "مشكلة سعر/عرض",
  "أخرى",
];

export default function Home() {
  const [type, setType] = useState<FormType | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // مشتركة
  const [complaintKind, setComplaintKind] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");

  // فرع
  const [branchName, setBranchName] = useState("");
  const [branchNotes, setBranchNotes] = useState("");

  // منتج
  const [productDesc, setProductDesc] = useState("");

  // طلب اونلاين
  const [orderNo, setOrderNo] = useState("");
  const [orderDate, setOrderDate] = useState("");

  const formTitle = useMemo(() => {
    if (type === "branch") return "شكوى على فرع";
    if (type === "order") return "شكوى على طلب اونلاين";
    if (type === "product") return "شكوى على منتج";
    return "";
  }, [type]);

  const formSubtitle = useMemo(() => {
    if (type === "branch") return "يرجى تعبئة جميع الحقول المطلوبة";
    if (type === "order") return "يرجى تعبئة جميع الحقول المطلوبة";
    if (type === "product") return "يرجى تعبئة جميع الحقول المطلوبة";
    return "";
  }, [type]);

  const isMobileValid = (v: string) => /^05\d{8}$/.test(v.trim());

  const canSubmit = () => {
    if (!type) return false;
    if (!complaintKind || !fullName || !mobile) return false;
    if (!isMobileValid(mobile)) return false;

    if (type === "branch") return !!branchName;
    if (type === "product") return !!productDesc;
    if (type === "order") return !!orderNo && !!orderDate;

    return false;
  };

  const resetAll = () => {
    setType(null);
    setSubmitted(false);
    setCopied(false);

    setComplaintKind("");
    setFullName("");
    setMobile("");

    setBranchName("");
    setBranchNotes("");

    setProductDesc("");

    setOrderNo("");
    setOrderDate("");
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(DISCOUNT_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      alert("لم يتم النسخ تلقائيًا، انسخ الكود يدويًا.");
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!canSubmit()) return;

  const payload = {
    type,
    complaintKind,
    fullName,
    mobile,
    branchName,
    branchNotes,
    productDesc,
    orderNo,
    orderDate,
  };

  const res = await fetch("/api/complaints", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const json = await res.json();
  if (!json.ok) {
    alert("صار خطأ أثناء إرسال الشكوى. حاول مرة ثانية.");
    console.error(json);
    return;
  }

  setSubmitted(true);
};


  return (
    <main className="min-h-screen bg-[#fbfbf9] text-[#2b1b12]">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://www.qasralawani.com/imgs/layout/Logo.png"
            alt="قصر الأواني"
            className="h-14 w-auto"
          />
        </div>

        {/* Hero */}
        <div className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
            شاركنا ملاحظاتك
          </h1>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#b63a3a] mt-2">
            صوتك مسموع
          </h2>

          <p className="text-[#7a6a61] mt-4 text-sm md:text-base">
            الرابط مخصص لتقديم الشكاوى والملاحظات بكل شفافية
          </p>

          <div className="flex justify-center mt-6">
            <div className="inline-flex items-center gap-2 bg-[#f3e7d6] text-[#a06a1a] px-5 py-2 rounded-full border border-[#ead6b8]">
              <span className="text-lg">🎁</span>
              <span className="font-semibold">
                احصل على خصم إضافي عند إكمال الشكوى
              </span>
            </div>
          </div>
        </div>

        {/* Section */}
        <div className="text-center mt-14">
          <h3 className="text-2xl md:text-3xl font-extrabold">
            اختر نوع الشكوى
          </h3>
          <p className="text-[#7a6a61] mt-3">
            حدد نوع الشكوى لنتمكن من خدمتك بشكل أفضل
          </p>
        </div>

        {/* Cards */}
        {!type && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <Card
              title="شكوى على منتج"
              subtitle="مشكلة في جودة أو حالة المنتج"
              icon="📦"
              onClick={() => setType("product")}
            />
            <Card
              title="شكوى على طلب اونلاين"
              subtitle="مشكلة في طلبك الإلكتروني"
              icon="🛒"
              onClick={() => setType("order")}
            />
            <Card
              title="شكوى على فرع"
              subtitle="مشكلة متعلقة بأحد فروعنا"
              icon="🏬"
              onClick={() => setType("branch")}
            />
          </div>
        )}

        {/* Form Card */}
        {type && (
          <div className="mt-10 bg-white rounded-3xl border border-[#efe7df] shadow-sm p-6 md:p-8">
            <div className="text-center">
              <h4 className="text-xl md:text-2xl font-extrabold">{formTitle}</h4>
              <p className="text-[#7a6a61] mt-2">{formSubtitle}</p>
            </div>

            <form onSubmit={onSubmit} className="mt-8 grid gap-4">
              {/* النوع الخاص */}
              {type === "branch" && (
                <>
                  <Field label="اسم الفرع *">
                    <input
                      className="input"
                      placeholder="أدخل اسم الفرع"
                      value={branchName}
                      onChange={(e) => setBranchName(e.target.value)}
                      required
                    />
                  </Field>

                  <Field label="الملاحظات / التطويرات">
                    <textarea
                      className="input min-h-[120px]"
                      placeholder="شاركنا ملاحظاتك واقتراحاتك للتطوير..."
                      value={branchNotes}
                      onChange={(e) => setBranchNotes(e.target.value)}
                    />
                  </Field>
                </>
              )}

              {type === "product" && (
                <Field label="المنتج (وصف) *">
                  <textarea
                    className="input min-h-[120px]"
                    placeholder="صف المنتج الذي تريد تقديم شكوى بشأنه..."
                    value={productDesc}
                    onChange={(e) => setProductDesc(e.target.value)}
                    required
                  />
                </Field>
              )}

              {type === "order" && (
                <>
                  <Field label="رقم الطلب *">
                    <input
                      className="input"
                      placeholder="أدخل رقم الطلب"
                      value={orderNo}
                      onChange={(e) => setOrderNo(e.target.value)}
                      required
                    />
                  </Field>

                  <Field label="تاريخ الطلب *">
                    <input
                      type="date"
                      className="input"
                      value={orderDate}
                      onChange={(e) => setOrderDate(e.target.value)}
                      required
                    />
                  </Field>
                </>
              )}

              {/* مشتركة */}
              <Field label="نوع الشكوى *">
                <select
                  className="input"
                  value={complaintKind}
                  onChange={(e) => setComplaintKind(e.target.value)}
                  required
                >
                  <option value="">اختر نوع الشكوى</option>
                  {complaintKinds.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </Field>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Field label="اسم مقدم الشكوى *">
                  <input
                    className="input"
                    placeholder="أدخل اسمك الكامل"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </Field>

                <Field label="رقم جوال مقدم الشكوى *">
                  <input
                    className="input"
                    placeholder="05XXXXXXXX"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    inputMode="numeric"
                    required
                  />
                  {!isMobileValid(mobile) && mobile.length > 0 && (
                    <p className="text-xs text-red-600 mt-2">
                      رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام
                    </p>
                  )}
                </Field>
              </div>

              <button
                type="submit"
                disabled={!canSubmit()}
                className="mt-2 w-full rounded-full py-3 font-extrabold text-white bg-[#2b1b12] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                إرسال الشكوى
              </button>

              <button
                type="button"
                onClick={() => setType(null)}
                className="w-full rounded-full py-3 font-bold bg-[#f6f0ea] text-[#2b1b12] border border-[#efe7df]"
              >
                رجوع لاختيار النوع
              </button>

              <p className="text-center text-xs text-[#7a6a61] mt-2">
                يرجى تعبئة جميع الحقول المطلوبة
              </p>
            </form>
          </div>
        )}

        {/* Success Popup */}
        {submitted && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
            <div className="w-full max-w-md bg-white rounded-3xl border border-[#efe7df] shadow-lg p-6 text-center">
              <h3 className="text-2xl font-extrabold">شكرًا لك 🌷</h3>
              <p className="text-[#7a6a61] mt-2">
                تم استلام الشكوى بنجاح. هذا كود الخصم الخاص بك:
              </p>

              <div className="mt-5 flex items-center justify-between gap-2 bg-[#fbfbf9] border border-[#efe7df] rounded-2xl px-4 py-3">
                <span className="font-extrabold text-lg tracking-wider">
                  {DISCOUNT_CODE}
                </span>
                <button
                  onClick={copyCode}
                  className="rounded-full px-4 py-2 font-bold text-white bg-[#2b1b12]"
                >
                  {copied ? "تم النسخ ✅" : "نسخ"}
                </button>
              </div>

              <div className="grid gap-3 mt-6">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setCopied(false);
                    setType(null);
                  }}
                  className="w-full rounded-full py-3 font-extrabold text-white bg-[#2b1b12]"
                >
                  إرسال شكوى جديدة
                </button>

                <button
                  onClick={resetAll}
                  className="w-full rounded-full py-3 font-bold bg-[#f6f0ea] text-[#2b1b12] border border-[#efe7df]"
                >
                  إغلاق
                </button>
              </div>
            </div>
          </div>
        )}

        <p className="text-center text-xs text-[#7a6a61] mt-10">
          © {new Date().getFullYear()} — جميع الحقوق محفوظة
        </p>

        {/* Styles */}
        <style jsx>{`
          .input {
            width: 100%;
            border: 1px solid #efe7df;
            background: #fff;
            border-radius: 16px;
            padding: 12px 14px;
            outline: none;
          }
          .input:focus {
            border-color: #d8c8bb;
            box-shadow: 0 0 0 3px rgba(43, 27, 18, 0.08);
          }
        `}</style>
      </div>
    </main>
  );
}

function Card({
  title,
  subtitle,
  icon,
  onClick,
}: {
  title: string;
  subtitle: string;
  icon: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="text-right bg-white rounded-3xl border border-[#efe7df] shadow-sm p-6 hover:shadow-md transition"
    >
      <div className="flex justify-center">
        <div className="h-14 w-14 rounded-2xl bg-[#f6f0ea] flex items-center justify-center text-2xl border border-[#efe7df]">
          {icon}
        </div>
      </div>

      <div className="mt-5 text-center">
        <div className="font-extrabold text-lg">{title}</div>
        <div className="text-sm text-[#7a6a61] mt-1">{subtitle}</div>
      </div>
    </button>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-bold text-[#2b1b12] mb-2">
        {label}
      </label>
      {children}
    </div>
  );
}
