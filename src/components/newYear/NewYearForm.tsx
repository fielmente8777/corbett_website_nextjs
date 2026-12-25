"use client";
import useBookingForm from "@/hooks/useBookingForm";
import { countries } from "@/utils/countryCode";
import { NEW_YEAR_STAY } from "@/utils/season";
import CaptchaPopup from "../forms/CaptchaPopup";
import styles from "./new-year-form.module.css";

const guestOptions = ["1", "2", "3", "4", "5", "6", "7 or more"];

// Short enquiry form: the dates are fixed, so guests only give name, mobile and guest count.
const NewYearForm = () => {
  const {
    formData,
    errors,
    isSubmitting,
    handleChange,
    setFieldValue,
    handleSubmit,
    captchaKey,
    captchaOpen,
    closeCaptcha,
    submitLead,
  } = useBookingForm({
    includeGuests: true,
    formName: "new-year-2027",
    messagePrefix: `New Year stay: ${NEW_YEAR_STAY.label}`,
    defaults: {
      checkIn: NEW_YEAR_STAY.checkIn,
      checkOut: NEW_YEAR_STAY.checkOut,
      guests: "2",
    },
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-labelledby="new-year-form-title">
      <h2 id="new-year-form-title">Check New Year availability</h2>
      <p className={styles.lead}>Our reservations team will get back to you with rooms and rates.</p>

      <label className={styles.field}>
        <span>Full name</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <em role="alert">{errors.name}</em>}
      </label>

      <div className={styles.field}>
        <label htmlFor="new-year-phone">Mobile number</label>
        <div className={styles.phone}>
          <select
            aria-label="Country code"
            value={formData.countryCode}
            onChange={(e) => setFieldValue("countryCode", e.target.value)}
          >
            {countries.map((country, index) => (
              <option key={index} value={country.code}>
                {country.code}
              </option>
            ))}
          </select>
          <input
            id="new-year-phone"
            type="tel"
            name="phone"
            inputMode="numeric"
            autoComplete="tel-national"
            value={formData.phone}
            onChange={(e) => setFieldValue("phone", e.target.value.replace(/\D/g, ""))}
            aria-invalid={Boolean(errors.phone)}
          />
        </div>
        {errors.phone && <em role="alert">{errors.phone}</em>}
      </div>

      <label className={styles.field}>
        <span>Guests</span>
        <select value={formData.guests} onChange={(e) => setFieldValue("guests", e.target.value)}>
          {guestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Get rates and availability"}
      </button>

      <CaptchaPopup
        open={captchaOpen}
        onClose={closeCaptcha}
        onSubmit={submitLead}
        isSubmitting={isSubmitting}
        error={errors.captcha}
        reloadKey={captchaKey}
        captchaUrl="/api/captcha"
      />
    </form>
  );
};

export default NewYearForm;
