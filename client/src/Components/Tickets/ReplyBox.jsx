
import { useState } from "react";
import { Send } from "lucide-react";

function ReplyBox({ onSend }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    onSend(message.trim());
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6">

      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Write a Reply
      </label>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your response to the customer..."
        rows="4"
        className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:ring-2 focus:ring-violet-200 resize-none"
      />

      <div className="flex justify-end mt-3">
        <button
          type="submit"
          disabled={!message.trim()}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white px-5 py-3 rounded-xl text-sm font-medium"
        >
          <Send size={16} />
          Send Reply
        </button>
      </div>

    </form>
  );
}

export default ReplyBox;
