"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, ContactFormData } from "@/lib/validations";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

interface Props {
  defaultProject?: "Merry Land" | "Subhan Smart City" | "Both";
  dark?: boolean;
}

export default function EnquiryForm({ defaultProject, dark = false }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMsg, setStatusMsg] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { projectInterest: defaultProject || "Merry Land" },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus("success");
        setStatusMsg(json.message);
        reset();
      } else {
        setStatus("error");
        setStatusMsg(json.error || "Something went wrong");
      }
    } catch {
      setStatus("error");
      setStatusMsg("Network error. Please try again.");
    }
  };

  const bg = dark ? "#132040" : "#FFFFFF";
  const border = dark ? "1px solid rgba(201,168,76,0.2)" : "1px solid #E5E0D8";
  const textColor = dark ? "#F5F0E8" : "#1A1A2E";
  const placeholderColor = dark ? "#8B9BB4" : "#8B96A8";

  const inputStyle: React.CSSProperties = {
    background: bg,
    border,
    color: textColor,
    fontFamily: "DM Sans, sans-serif",
    borderRadius: "2px",
  };

  const inputClass = "w-full px-4 py-3 text-sm outline-none transition-all duration-200 focus:border-[#C9A84C]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <input
            {...register("name")}
            placeholder="Full Name *"
            className={inputClass}
            style={{ ...inputStyle, "::placeholder": { color: placeholderColor } } as React.CSSProperties}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <input
            {...register("phone")}
            placeholder="Phone (03001234567) *"
            className={inputClass}
            style={inputStyle}
          />
          {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <input
          {...register("email")}
          type="email"
          placeholder="Email Address"
          className={inputClass}
          style={inputStyle}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <select
            {...register("projectInterest")}
            className={inputClass}
            style={{ ...inputStyle, color: textColor }}
          >
            <option value="Merry Land">Merry Land</option>
            <option value="Subhan Smart City">Subhan Smart City</option>
            <option value="Both">Both Projects</option>
          </select>
          {errors.projectInterest && <p className="text-red-500 text-xs mt-1">{errors.projectInterest.message}</p>}
        </div>
        <div>
          <select
            {...register("plotSize")}
            className={inputClass}
            style={{ ...inputStyle, color: textColor }}
          >
            <option value="">Plot Size (optional)</option>
            <option value="3 Marla">3 Marla</option>
            <option value="5 Marla">5 Marla</option>
            <option value="10 Marla">10 Marla</option>
            <option value="1 Kanal">1 Kanal</option>
          </select>
        </div>
      </div>

      <div>
        <textarea
          {...register("message")}
          placeholder="Your message (optional)"
          rows={4}
          className={inputClass}
          style={{ ...inputStyle, resize: "vertical" }}
        />
      </div>

      {status === "success" && (
        <div className="flex items-center gap-2 p-4 rounded-sm text-sm text-green-700" style={{ background: "#DCFCE7", border: "1px solid #BBF7D0" }}>
          <CheckCircle size={16} /> {statusMsg}
        </div>
      )}
      {status === "error" && (
        <div className="flex items-center gap-2 p-4 rounded-sm text-sm text-red-700" style={{ background: "#FEE2E2", border: "1px solid #FECACA" }}>
          <AlertCircle size={16} /> {statusMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-sm text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-50"
        style={{ background: "#C9A84C", color: "#0B1628", letterSpacing: "0.05em" }}
      >
        {status === "loading" ? (
          <span className="w-4 h-4 border-2 border-[#0B1628] border-t-transparent rounded-full animate-spin" />
        ) : (
          <><Send size={15} /> Send Enquiry</>
        )}
      </button>
    </form>
  );
}
