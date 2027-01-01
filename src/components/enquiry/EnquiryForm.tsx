"use client";
import useBookingForm from "@/hooks/useBookingForm";
import { countries } from "@/utils/countryCode";
import CaptchaPopup from "../forms/CaptchaPopup";
import styles from "./enquiry-form.module.css";

interface EnquiryFormProps {
  id: string;
  /** sent to Google Tag Manager with the lead */
  formName: string;
  /** first line of the message the reservations team receives */
  prefix: string;
  title: string;
  lead: string;
  /** ask for check-in and check-out dates */
  askDates?: boolean;
  groupLabel: string;
  groupOptions: string[];
  /** one extra choice, e.g. event type or preferred month */
  choice?: { label: string; options: string[] };
  buttonLabel: string;
}

// Short enquiry form used on the winter, corporate and wedding pages.
// Leads go to the same /api/lead endpoint as every other form on the site.
const EnquiryForm = ({ id, formName, prefix, title, lead, askDates, groupLabel, groupOptions, choice, buttonLabel }: EnquiryFormProps) => {
  const {
    formData, errors, isSubmitting, handleChange, setFieldValue, handleSubmit,
    captchaKey, captchaOpen, closeCaptcha, submitLead,
  } = useBookingForm({
    includeGuests: true,
    includeCheckIn: askDates,
    includeCheckOut: askDates,
    includeMessage: Boolean(choice),
    formName,
    messagePrefix: prefix,
    defaults: { guests: groupOptions[0], message: choice ? `${choice.label}: ${choice.options[0]}` : "" },
  });
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form id={id} className={styles.form} onSubmit={handleSubmit} noValidate aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className={styles.lead}>{lead}</p>

      <label className={styles.field}>
        <span>Full name</span>
        <input type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} />
        {errors.name && <em role="alert">{errors.name}</em>}
      </label>

      <div className={styles.field}>
        <label htmlFor={`${id}-phone`}>Mobile number</label>
        <div className={styles.phone}>
          <select aria-label="Country code" value={formData.countryCode} onChange={(e) => setFieldValue("countryCode", e.target.value)}>
            {countries.map((country, index) => (
              <option key={index} value={country.code}>{country.code}</option>
            ))}
          </select>
          <input id={`${id}-phone`} type="tel" name="phone" inputMode="numeric" autoComplete="tel-national" value={formData.phone}
            onChange={(e) => setFieldValue("phone", e.target.value.replace(/\D/g, ""))} aria-invalid={Boolean(errors.phone)} />
        </div>
        {errors.phone && <em role="alert">{errors.phone}</em>}
      </div>

      {askDates && (
        <div className={styles.row}>
          <label className={styles.field}>
            <span>Check-in</span>
            <input type="date" name="checkIn" min={today} value={formData.checkIn} onChange={handleChange} aria-invalid={Boolean(errors.checkIn)} />
            {errors.checkIn && <em role="alert">{errors.checkIn}</em>}
          </label>
          <label className={styles.field}>
            <span>Check-out</span>
            <input type="date" name="checkOut" min={formData.checkIn || today} value={formData.checkOut} onChange={handleChange} aria-invalid={Boolean(errors.checkOut)} />
            {errors.checkOut && <em role="alert">{errors.checkOut}</em>}
          </label>
        </div>
      )}

      <label className={styles.field}>
        <span>{groupLabel}</span>
        <select value={formData.guests} onChange={(e) => setFieldValue("guests", e.target.value)}>
          {groupOptions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </label>

      {choice && (
        <label className={styles.field}>
          <span>{choice.label}</span>
          <select defaultValue={choice.options[0]} onChange={(e) => setFieldValue("message", `${choice.label}: ${e.target.value}`)}>
            {choice.options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
      )}

      <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : buttonLabel}</button>

      <CaptchaPopup open={captchaOpen} onClose={closeCaptcha} onSubmit={submitLead} isSubmitting={isSubmitting}
        error={errors.captcha} reloadKey={captchaKey} captchaUrl="/api/captcha" />
    </form>
  );
};

export default EnquiryForm;
