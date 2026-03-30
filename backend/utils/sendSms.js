import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// ✅ Phone formatter (India default)
const formatPhone = (phone) => {
  if (!phone) throw new Error("Phone number is required");

  // remove spaces, dashes etc.
  let cleaned = phone.replace(/\D/g, "");

  // already international
  if (cleaned.startsWith("91") && cleaned.length === 12) {
    return `+${cleaned}`;
  }

  // normal Indian number
  if (cleaned.length === 10) {
    return `+91${cleaned}`;
  }

  // fallback
  if (!cleaned.startsWith("+")) {
    return `+${cleaned}`;
  }

  return cleaned;
};

const sendSms = async ({ phone, message }) => {
  try {
    const formattedPhone = formatPhone(phone);

    const response = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: formattedPhone,
    });

    console.log("SMS SENT:", response.sid);

    return {
      success: true,
      sid: response.sid,
      to: formattedPhone,
    };
  } catch (error) {
    console.error("Twilio SMS Error:", error.message);

    throw new Error(
      error?.message || "Failed to send SMS via Twilio"
    );
  }
};

export default sendSms;