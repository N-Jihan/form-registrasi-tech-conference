import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

export default function FormRegistrasiTechConference() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm();

  
  const [isSubmitted, setIsSubmitted] = useState(false);

  
  function validatePassword(value) {
    if (!value) return false;
    const minLen = value.length >= 8;
    const hasNumber = /[0-9]/.test(value);
    const hasSymbol = /[!@#$%^&*]/.test(value);
    return minLen && hasNumber && hasSymbol;
  }

  const onSubmit = (data) => {
    console.log(data);
    setIsSubmitted(true);
  };

  
  useEffect(() => {
    if (!isSubmitted) return;
    const t = setTimeout(() => setIsSubmitted(false), 3000);
    return () => clearTimeout(t);
  }, [isSubmitted]);

  const fullName = watch("fullName");

  return (
    <div style={{ maxWidth: 720, margin: "24px auto", padding: 20, fontFamily: "Inter, sans-serif" }}>
      <h2>Form Registrasi — Tech Conference</h2>

      {isSubmitted && (
        <div
          role="status"
          style={{
            margin: "12px 0",
            padding: 12,
            background: "#E6FFED",
            border: "1px solid #27AE60",
            borderRadius: 6,
          }}
        >
          <strong>Registrasi Berhasil, {fullName || "Peserta"}!</strong>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* 1. Nama Lengkap */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="fullName">Nama Lengkap</label>
          <input
            id="fullName"
            {...register("fullName", { required: "Nama lengkap wajib diisi" })}
            placeholder="Nama Lengkap"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
          {errors.fullName && <p style={{ color: "#C53030" }}>{errors.fullName.message}</p>}
        </div>

        {/* 2. Username */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            {...register("username", {
              required: "Username wajib diisi",
              minLength: { value: 6, message: "Username minimal 6 karakter" },
              maxLength: { value: 20, message: "Username maksimal 20 karakter" },
            })}
            placeholder="username123"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
          {errors.username && <p style={{ color: "#C53030" }}>{errors.username.message}</p>}
        </div>

        {/* 3. Email */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register("email", {
              required: "Email wajib diisi",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Format email tidak valid" },
            })}
            placeholder="name@example.com"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
          {errors.email && <p style={{ color: "#C53030" }}>{errors.email.message}</p>}
        </div>

        {/* 4. Password */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            {...register("password", {
              required: "Password harus 8+ karakter, mengandung angka & simbol",
              validate: (v) => validatePassword(v) || "Password harus 8+ karakter, mengandung angka & simbol",
            })}
            placeholder="Masukkan password"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
          {errors.password && <p style={{ color: "#C53030" }}>{errors.password.message}</p>}
        </div>

        {/* 5. Umur */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="age">Umur</label>
          <input
            id="age"
            type="number"
            {...register("age", {
              required: "Peserta harus berusia antara 18 dan 100 tahun",
              valueAsNumber: true,
              validate: (v) => {
                if (typeof v !== "number" || Number.isNaN(v)) return "Peserta harus berusia antara 18 dan 100 tahun";
                if (v < 18 || v > 100) return "Peserta harus berusia antara 18 dan 100 tahun";
                return true;
              },
            })}
            placeholder="18"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
          {errors.age && <p style={{ color: "#C53030" }}>{errors.age.message}</p>}
        </div>

        {/* 6. Tipe Tiket */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="ticketType">Tipe Tiket</label>
          <select
            id="ticketType"
            {...register("ticketType", { required: "Anda harus memilih tipe tiket" })}
            defaultValue=""
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          >
            <option value="">-- Pilih Tipe Tiket --</option>
            <option value="General Access">General Access</option>
            <option value="VIP">VIP</option>
            <option value="Student">Student</option>
          </select>
          {errors.ticketType && <p style={{ color: "#C53030" }}>{errors.ticketType.message}</p>}
        </div>

        {/* 7. Situs Web Pribadi (opsional) */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="websiteUrl">Situs Web Pribadi (opsional)</label>
          <input
            id="websiteUrl"
            {...register("websiteUrl", {
              pattern: {
                value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
                message: "Format URL tidak valid",
              },
            })}
            placeholder="https://contoh.com"
            style={{ display: "block", width: "100%", padding: 8, marginTop: 6 }}
          />
          {errors.websiteUrl && <p style={{ color: "#C53030" }}>{errors.websiteUrl.message}</p>}
        </div>

        {/* 8. Setuju syarat & ketentuan */}
        <div style={{ marginBottom: 12 }}>
          <label htmlFor="agreeToTerms" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <input
              id="agreeToTerms"
              type="checkbox"
              {...register("agreeToTerms", { required: "Anda harus menyetujui syarat dan ketentuan" })}
            />
            <span>Saya setuju dengan syarat & ketentuan</span>
          </label>
          {errors.agreeToTerms && <p style={{ color: "#C53030" }}>{errors.agreeToTerms.message}</p>}
        </div>

        <div style={{ marginTop: 12 }}>
          <button type="submit" disabled={isSubmitting} style={{ padding: "10px 16px" }}>
            {isSubmitting ? "Mengirim..." : "Daftar"}
          </button>
        </div>
      </form>
    </div>
  );
}
