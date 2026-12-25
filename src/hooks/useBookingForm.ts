import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useDebounce } from "./useDebounce";
import { contacts } from "@/utils/constant";
import { trackLeadSuccess } from "@/utils/trackLead";

interface BookingFormData {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  checkIn?: string;
  checkOut?: string;
  message?: string;
  guests?: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  checkIn?: string;
  checkOut?: string;
  captcha?: string;
  [key: string]: string | undefined;
}

interface UseBookingFormProps {
  includeCheckIn?: boolean;
  includeCheckOut?: boolean;
  includeMessage?: boolean;
  /** ask for the number of guests */
  includeGuests?: boolean;
  /** starting values, e.g. fixed stay dates */
  defaults?: Partial<BookingFormData>;
  /** name sent with the Google Tag Manager form event */
  formName?: string;
  /** added in front of the message the team receives */
  messagePrefix?: string;
  formHid?: string;
  onSubmitSuccess?: () => void;
}

const initialFormData: BookingFormData = {
  name: "",
  countryCode: "+91",
  phone: "",
  email: "",
  checkIn: "",
  checkOut: "",
  message: "",
};

const useBookingForm = ({
  includeCheckIn,
  includeCheckOut,
  includeMessage,
  includeGuests,
  defaults,
  formName = "enquiry",
  messagePrefix,
  onSubmitSuccess,
}: UseBookingFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    ...initialFormData,
    ...defaults,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [captchaKey, setCaptchaKey] = useState(0);
  const [captchaOpen, setCaptchaOpen] = useState(false);
  // Synchronous lock: state updates are async, so a fast double click / double
  // Enter could otherwise send the same lead twice before `isSubmitting` renders.
  const submitLockRef = useRef(false);
  const router = useRouter();

  const debouncedEmail = useDebounce(formData.email, 500);
  const debouncedPhone = useDebounce(formData.phone, 500);
  const debouncedName = useDebounce(formData.name, 500);

  const validateEmail = (email: string): boolean =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone: string): boolean => {
    const re = /^[0-9]{10,15}$/;
    return re.test(phone);
  };

  // Debounced Email Validation
  useEffect(() => {
    if (debouncedEmail && !validateEmail(debouncedEmail)) {
      setErrors((prev) => ({
        ...prev,
        email: "Invalid email format",
      }));
    } else {
      setErrors((prev) => ({
        ...prev,
        email: undefined,
      }));
    }
  }, [debouncedEmail]);

  // Debounced Phone Validation
  useEffect(() => {
    if (debouncedPhone && !validatePhone(debouncedPhone)) {
      setErrors((prev) => ({
        ...prev,
        phone: "Phone must be 10-15 digits",
      }));
    } else if (debouncedPhone && validatePhone(debouncedPhone)) {
      setErrors((prev) => ({
        ...prev,
        phone: undefined,
      }));
    }
  }, [debouncedPhone]);

  // Debounced Name Validation
  useEffect(() => {
    if (debouncedName && !debouncedName.trim()) {
      setErrors((prev) => ({
        ...prev,
        name: "Name cannot be empty",
      }));
    } else if (debouncedName && debouncedName.trim()) {
      setErrors((prev) => ({
        ...prev,
        name: undefined,
      }));
    }
  }, [debouncedName]);

  const validateForm = useCallback(() => {
    const newErrors: FormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name cannot be empty";
      isValid = false;
    }

    if (!validatePhone(formData.phone)) {
      newErrors.phone = "Phone must be 10-15 digits";
      isValid = false;
    }

    // email is optional: the lead API saves and alerts on name + phone
    if (formData.email.trim() && !validateEmail(formData.email.trim())) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }

    if (includeCheckIn && !formData.checkIn) {
      newErrors.checkIn = "Check-in date is required";
      isValid = false;
    }

    if (includeCheckOut && !formData.checkOut) {
      newErrors.checkOut = "Check-out date is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [formData, includeCheckIn, includeCheckOut]);

  // handle form submission
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name as keyof FormErrors]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
    }
  };

  const setFieldValue = (field: keyof BookingFormData, value: string) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [field]: value,
    }));

    if (errors[field as keyof FormErrors]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [field]: "",
      }));
    }
  };

  // reset form
  const resetForm = () => {
    setFormData({ ...initialFormData, ...defaults });
    setErrors({});
  };

  // Loads a fresh captcha code in the popup (a code can be tried only once)
  const reloadCaptcha = () => setCaptchaKey((k) => k + 1);

  // Step 1: Submit -> check fields, then open the captcha popup
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submitLockRef.current || captchaOpen) return;

    if (!validateForm()) return;

    setErrors((prev) => ({ ...prev, captcha: undefined }));
    reloadCaptcha();
    setCaptchaOpen(true);
  };

  const closeCaptcha = () => {
    if (submitLockRef.current) return;
    setCaptchaOpen(false);
    setErrors((prev) => ({ ...prev, captcha: undefined }));
  };

  // Step 2: user enters the code in the popup -> send the lead
  const submitLead = async (captchaToken: string, captchaAnswer: string) => {
    if (submitLockRef.current || !captchaToken || captchaAnswer.length !== 5) return;
    submitLockRef.current = true;
    let succeeded = false;

    setErrors((prev) => ({ ...prev, captcha: undefined }));
    setIsSubmitting(true);
    try {
      const descriptionPart = [];
      if (messagePrefix) descriptionPart.push(messagePrefix);
      if (includeGuests && formData.guests) {
        descriptionPart.push(`Guests: ${formData.guests}`);
      }
      if (includeCheckIn) {
        descriptionPart.push(`Check-in: ${formData.checkIn}`);
      }
      if (includeCheckOut) {
        descriptionPart.push(`Check-out: ${formData.checkOut}`);
      }
      if (includeMessage) {
        descriptionPart.push(`Message: ${formData.message}`);
      }
      const description = descriptionPart.join("\n");

      const { data } = await axios.post(
        "/api/lead",
        {
          captchaToken,
          captchaAnswer,
          domain: contacts.formDomain,
          name: formData.name,
          email: formData.email.trim(),
          phone: formData.countryCode + formData.phone,
          checkIn: formData.checkIn,
          checkOut: formData.checkOut,
          guests: formData.guests,
          message: description,
          source: "webform",
          sourceUrl: window.location.href,
          // hId: contact.formHid ? contact.formHid : formHid,
        }
      );

      if (data.success) {
        succeeded = true;
        trackLeadSuccess(formName);
        setCaptchaOpen(false);
        setSubmitSuccess(true);
        resetForm();
        if (onSubmitSuccess) {
          onSubmitSuccess();
        }

        setTimeout(() => {
          setSubmitSuccess(false);
        }, 3000);
        router.push("/thank-you");
      } else {
        // failed / expired captcha -> keep popup open and show the error there
        setErrors((prev) => ({
          ...prev,
          captcha: data.message || "Something went wrong. Please try again.",
        }));
      }
    } catch (e) {
      console.error(e);
      setErrors((prev) => ({
        ...prev,
        captcha: "Something went wrong. Please try again.",
      }));
    } finally {
      if (succeeded) {
        // keep the form locked while the page redirects to /thank-you,
        // then release it as a fallback in case no navigation happens
        setTimeout(() => {
          submitLockRef.current = false;
          setIsSubmitting(false);
        }, 5000);
      } else {
        submitLockRef.current = false;
        setIsSubmitting(false);
        // captcha token works only once, so load a fresh captcha
        reloadCaptcha();
      }
    }
  };

  return {
    formData,
    setFormData,
    errors,
    isSubmitting,
    setIsSubmitting,
    submitSuccess,
    setSubmitSuccess,
    includeCheckIn,
    includeCheckOut,
    includeMessage,
    onSubmitSuccess,
    handleChange,
    setFieldValue,
    handleSubmit,
    captchaKey,
    captchaOpen,
    closeCaptcha,
    submitLead,
  };
};

export default useBookingForm;
