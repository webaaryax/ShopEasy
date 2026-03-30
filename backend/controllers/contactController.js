import asyncHandler from "../utils/asyncHandler.js";
import ContactMessage from "../models/ContactMessage.js";
import sendMail from "../utils/sendEmail.js";

export const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    res.status(400);
    throw new Error("Name, email, subject and message are required");
  }

  const contactMessage = await ContactMessage.create({
    name,
    email,
    phone,
    subject,
    message,
  });

  res.status(201).json({
    success: true,
    message: "Your message has been sent successfully",
    contactMessage,
  });
});

export const getContactMessages = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const keyword = req.query.keyword?.trim() || "";
  const status = req.query.status || "";

  const query = {};

  if (keyword) {
    query.$or = [
      { name: { $regex: keyword, $options: "i" } },
      { email: { $regex: keyword, $options: "i" } },
      { subject: { $regex: keyword, $options: "i" } },
      { message: { $regex: keyword, $options: "i" } },
    ];
  }

  if (status) {
    query.status = status;
  }

  const totalMessages = await ContactMessage.countDocuments(query);
  const messages = await ContactMessage.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    messages,
    page,
    pages: Math.ceil(totalMessages / limit),
    totalMessages,
  });
});

export const getContactMessageById = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);

  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }

  if (message.status === "new") {
    message.status = "read";
    await message.save();
  }

  res.json({
    success: true,
    message,
  });
});

export const replyToContactMessage = asyncHandler(async (req, res) => {
  const { reply } = req.body;

  if (!reply) {
    res.status(400);
    throw new Error("Reply message is required");
  }

  const message = await ContactMessage.findById(req.params.id);

  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }

  await sendMail({
    to: message.email,
    subject: `Re: ${message.subject}`,
    text: reply,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>Hello ${message.name},</h2>
        <p>${reply}</p>
        <br/>
        <p>Best regards,</p>
        <p><strong>Your Store Support Team</strong></p>
      </div>
    `,
  });

  message.adminReply = reply;
  message.status = "replied";
  message.repliedAt = new Date();

  await message.save();

  res.json({
    success: true,
    message: "Reply sent successfully",
    contactMessage: message,
  });
});

export const deleteContactMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);

  if (!message) {
    res.status(404);
    throw new Error("Message not found");
  }

  await message.deleteOne();

  res.json({
    success: true,
    message: "Message deleted successfully",
  });
});