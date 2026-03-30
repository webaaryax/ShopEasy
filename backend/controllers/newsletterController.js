import asyncHandler from "../utils/asyncHandler.js";
import NewsletterSubscriber from "../models/NewsletterSubscriber.js";
import sendMail from "../utils/sendEmail.js";

export const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email, name = "" } = req.body;

  if (!email) {
    res.status(400);
    throw new Error("Email is required");
  }

  const normalizedEmail = email.trim().toLowerCase();

  let subscriber = await NewsletterSubscriber.findOne({ email: normalizedEmail });

  if (subscriber) {
    if (!subscriber.isActive) {
      subscriber.isActive = true;
      subscriber.name = name || subscriber.name;
      await subscriber.save();
    }

    return res.status(200).json({
      success: true,
      message: "You are already subscribed to our newsletter",
      subscriber,
    });
  }

  subscriber = await NewsletterSubscriber.create({
    email: normalizedEmail,
    name,
  });

  res.status(201).json({
    success: true,
    message: "Subscribed successfully",
    subscriber,
  });
});

export const getNewsletterSubscribers = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const keyword = req.query.keyword?.trim() || "";

  const query = { isActive: true };

  if (keyword) {
    query.$or = [
      { email: { $regex: keyword, $options: "i" } },
      { name: { $regex: keyword, $options: "i" } },
    ];
  }

  const totalSubscribers = await NewsletterSubscriber.countDocuments(query);
  const subscribers = await NewsletterSubscriber.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    success: true,
    subscribers,
    page,
    pages: Math.ceil(totalSubscribers / limit),
    totalSubscribers,
  });
});

export const sendNewsletterToAll = asyncHandler(async (req, res) => {
  const { subject, messageHtml, messageText = "" } = req.body;

  if (!subject || !messageHtml) {
    res.status(400);
    throw new Error("Subject and messageHtml are required");
  }

  const subscribers = await NewsletterSubscriber.find({ isActive: true });

  if (!subscribers.length) {
    res.status(404);
    throw new Error("No active subscribers found");
  }

  const frontendUrl = process.env.CLIENT_URL || "http://localhost:5173";

  for (const subscriber of subscribers) {
    const unsubscribeUrl = `${frontendUrl}/unsubscribe/${subscriber.unsubscribeToken}`;

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #111827;">
        <div style="max-width: 640px; margin: 0 auto; padding: 24px;">
          <h2 style="margin-bottom: 16px;">${subject}</h2>
          <div>${messageHtml}</div>

          <hr style="margin: 32px 0; border: none; border-top: 1px solid #e5e7eb;" />

          <p style="font-size: 14px; color: #6b7280;">
            If you no longer want to receive these emails, you can unsubscribe below.
          </p>

          <a
            href="${unsubscribeUrl}"
            style="
              display: inline-block;
              margin-top: 12px;
              background: #111827;
              color: white;
              text-decoration: none;
              padding: 12px 20px;
              border-radius: 10px;
              font-size: 14px;
              font-weight: 600;
            "
          >
            Unsubscribe
          </a>
        </div>
      </div>
    `;

    await sendMail({
      to: subscriber.email,
      subject,
      html,
      text: `${messageText}\n\nUnsubscribe: ${unsubscribeUrl}`,
    });
  }

  res.json({
    success: true,
    message: "Newsletter sent successfully to all subscribers",
    totalSent: subscribers.length,
  });
});

export const unsubscribeNewsletter = asyncHandler(async (req, res) => {
  const { token } = req.params;

  const subscriber = await NewsletterSubscriber.findOne({
    unsubscribeToken: token,
    isActive: true,
  });

  if (!subscriber) {
    res.status(404);
    throw new Error("Invalid or expired unsubscribe link");
  }

  await subscriber.deleteOne();

  res.json({
    success: true,
    message: "You have been unsubscribed successfully",
  });
});

export const deleteSubscriber = asyncHandler(async (req, res) => {
  const subscriber = await NewsletterSubscriber.findById(req.params.id);

  if (!subscriber) {
    res.status(404);
    throw new Error("Subscriber not found");
  }

  await subscriber.deleteOne();

  res.json({
    success: true,
    message: "Subscriber deleted successfully",
  });
});