
import { BarChart3 } from "lucide-react";

function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Reports & Analytics
        </h1>
        <p className="text-gray-500 mt-2">
          Track your support team's performance and ticket activity.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-10 text-center">
        <BarChart3 size={48} className="mx-auto text-violet-600 mb-4" />

        <h2 className="text-xl font-semibold text-gray-800">
          Reports Dashboard Coming Soon
        </h2>

        <p className="text-gray-500 mt-2">
          Ticket analytics, performance charts, and team reports
          will appear here.
        </p>
      </div>
    </div>
  );
}

export default Reports;
