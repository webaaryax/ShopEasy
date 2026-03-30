import React, { useEffect, useState } from "react";
import {
  deleteContactMessageApi,
  getContactMessagesApi,
  replyToContactMessageApi,
} from "../services/contactApi";

const AdminContactMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(true);
  const [replyLoading, setReplyLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await getContactMessagesApi({ page: 1, limit: 20 });
      if (response?.data?.success) {
        setMessages(response.data.messages || []);
      }
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Failed to load messages"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleReply = async () => {
    if (!selectedMessage?._id || !reply.trim()) return;

    try {
      setReplyLoading(true);
      const response = await replyToContactMessageApi(selectedMessage._id, {
        reply,
      });

      if (response?.data?.success) {
        setReply("");
        await fetchMessages();
        const updated = response.data.contactMessage;
        setSelectedMessage(updated);
      }
    } catch (err) {
      alert(
        err?.response?.data?.message || err?.message || "Failed to send reply"
      );
    } finally {
      setReplyLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this message?");
    if (!confirmed) return;

    try {
      await deleteContactMessageApi(id);
      if (selectedMessage?._id === id) {
        setSelectedMessage(null);
        setReply("");
      }
      await fetchMessages();
    } catch (err) {
      alert(
        err?.response?.data?.message || err?.message || "Failed to delete message"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
          <p className="mt-2 text-sm text-gray-500">
            View customer messages and reply directly from admin panel.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
          <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Inbox</h2>

            {loading ? (
              <p className="text-sm text-gray-500">Loading messages...</p>
            ) : !messages.length ? (
              <p className="text-sm text-gray-500">No messages found.</p>
            ) : (
              <div className="space-y-3">
                {messages.map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => {
                      setSelectedMessage(item);
                      setReply(item.adminReply || "");
                    }}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      selectedMessage?._id === item._id
                        ? "border-gray-900 bg-gray-50"
                        : "border-gray-200 bg-white hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="truncate text-sm font-bold text-gray-900">
                        {item.name}
                      </p>
                      <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold uppercase text-gray-600">
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-gray-500">{item.email}</p>
                    <p className="mt-2 truncate text-sm text-gray-700">
                      {item.subject}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            {!selectedMessage ? (
              <div className="flex h-full min-h-105 items-center justify-center text-center">
                <p className="text-sm text-gray-500">
                  Select a message from inbox to view and reply.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <h2 className="text-xl font-bold text-gray-900">
                    {selectedMessage.subject}
                  </h2>
                  <p className="mt-2 text-sm text-gray-500">
                    From: {selectedMessage.name} ({selectedMessage.email})
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Phone: {selectedMessage.phone || "—"}
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
                  <p className="text-sm leading-7 text-gray-700">
                    {selectedMessage.message}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Reply Message
                  </label>
                  <textarea
                    rows={7}
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder="Write your reply here..."
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleReply}
                    disabled={replyLoading}
                    className="rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-70"
                  >
                    {replyLoading ? "Sending..." : "Send Reply"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(selectedMessage._id)}
                    className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                  >
                    Delete Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminContactMessagesPage;