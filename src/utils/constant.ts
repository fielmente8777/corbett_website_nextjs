import { isNewYearSeason, NEW_YEAR_WHATSAPP_TEXT } from "./season";

const embededtext = `Hello 
I’m planning a family vacation at Corbett The Grand.  
Kindly share details on room options, amenities, and availability for my travel dates.  
Looking forward to your response.`;

export const contacts = {
  email: ["reservations@corbetthegrand.com", "info@corbettthegrand.com"],
  phone: [
    "+91 89589 88800",
  ],
  // Single number for ALL calls & WhatsApp (Corbett The Grand)
  whatsapp: "+91 89589 88800",
  WhatsAppCta:
    "https://wa.me/918958988800?text=" +
    // New Year message until 1 January 2027, then the usual one
    encodeURIComponent(isNewYearSeason() ? NEW_YEAR_WHATSAPP_TEXT : embededtext),
  addresses: [
    {
      address:
        "Vill. Santoshpur Choi, Near Hanuman Dham, Ramnagar – 244715, Uttarakhand, India",
      addressUrl: "https://maps.app.goo.gl/qvdCViVFnByPyfXF7",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d211603.3948394075!2d79.133263!3d29.32892!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390a6cc76e0718f7%3A0xc7e15c013bd3ea2!2sCorbett%20The%20Grand!5e1!3m2!1sen!2sin!4v1776993599085!5m2!1sen!2sin",
    },
  ],
  contactInfos: {
    // Department numbers - shown ONLY in the footer & contact page (client request).
    // Every call / WhatsApp button elsewhere uses contact phone[0] / whatsapp above.
    individualStays: {
      phoneNumbers: ["+91-8958988800", "+91-8958988833"],
      emails: ["khushal@corbettthegrand.com", "ashwani@corbettthegrand.com"],
    },
    corporate: {
      phoneNumbers: ["+91-9711871016"],
      emails: ["reservation@corbettthegrand.com", "faheem@corbettthegrand.com"],
    },
    wedding: {
      phoneNumbers: ["+91-8958988810"],
      emails: ["reservation@corbettthegrand.com", "amit@corbettthegrand.com"],
    },
  },

  socialContacts: {
    facebook: "https://www.facebook.com/corbettthegrand",
    instagram: "https://www.instagram.com/corbett.the.grand",
    linkedin: "https://www.linkedin.com",
    twitter: "https://x.com/corbettgrand",
  },
  // formDomain: "sumittest11157821",
  formDomain: "corbettthegrand",
};
