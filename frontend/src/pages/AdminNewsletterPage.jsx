import React, { useEffect, useState } from "react";
import {
  deleteSubscriberApi,
  getNewsletterSubscribersApi,
  sendNewsletterToAllApi,
} from "../services/newsletterApi";

const AdminNewsletterPage = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [campaign, setCampaign] = useState({
    subject: "",
    messageHtml: "",
    messageText: "",
  });

  const fetchSubscribers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getNewsletterSubscribersApi({
        page: 1,
        limit: 50,
      });

      if (response?.data?.success) {
        setSubscribers(response.data.subscribers || []);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to load subscribers"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const handleSendCampaign = async () => {
    if (!campaign.subject.trim() || !campaign.messageHtml.trim()) {
      setError("Subject and email content are required");
      return;
    }

    try {
      setSending(true);
      setError("");
      setSuccess("");

      const response = await sendNewsletterToAllApi(campaign);

      if (response?.data?.success) {
        setSuccess(response.data.message || "Newsletter sent successfully");
        setCampaign({
          subject: "",
          messageHtml: "",
          messageText: "",
        });
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to send newsletter"
      );
    } finally {
      setSending(false);
    }
  };

  const handleDeleteSubscriber = async (id) => {
    const confirmed = window.confirm("Remove this subscriber?");
    if (!confirmed) return;

    try {
      await deleteSubscriberApi(id);
      await fetchSubscribers();
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to delete subscriber"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h1 className="text-2xl font-bold text-gray-900">Newsletter Campaigns</h1>
          <p className="mt-2 text-sm text-gray-500">
            View subscribers and send promotional emails to all active subscribers.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {success ? (
          <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            {success}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">
              Subscribers ({subscribers.length})
            </h2>

            {loading ? (
              <p className="text-sm text-gray-500">Loading subscribers...</p>
            ) : !subscribers.length ? (
              <p className="text-sm text-gray-500">No subscribers found.</p>
            ) : (
              <div className="space-y-3">
                {subscribers.map((subscriber) => (
                  <div
                    key={subscriber._id}
                    className="rounded-2xl border border-gray-200 bg-gray-50 p-4"
                  >
                    <p className="text-sm font-bold text-gray-900">
                      {subscriber.name || "Subscriber"}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {subscriber.email}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleDeleteSubscriber(subscriber._id)}
                      className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              Send Promotional Email
            </h2>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  value={campaign.subject}
                  onChange={(e) =>
                    setCampaign((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Enter email subject"
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  HTML Message
                </label>
                <textarea
                  rows={10}
                  value={campaign.messageHtml}
                  onChange={(e) =>
                    setCampaign((prev) => ({ ...prev, messageHtml: e.target.value }))
                  }
                  placeholder="<h2>Big Sale is Live</h2><p>Shop now and save more!</p>"
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Plain Text Message
                </label>
                <textarea
                  rows={5}
                  value={campaign.messageText}
                  onChange={(e) =>
                    setCampaign((prev) => ({ ...prev, messageText: e.target.value }))
                  }
                  placeholder="Big Sale is Live. Shop now and save more!"
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                />
              </div>

              <button
                type="button"
                onClick={handleSendCampaign}
                disabled={sending}
                className="rounded-2xl bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-70"
              >
                {sending ? "Sending..." : "Send To All Subscribers"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNewsletterPage;