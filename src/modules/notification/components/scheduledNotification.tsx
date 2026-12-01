
function ScheduledNotification() {
  return (
    <div className="min-h-[650px] p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Scheduled Notifications
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track notifications that are planned for delivery.
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          <span aria-hidden="true">↻</span>
          Refresh
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm font-medium text-blue-700">Scheduled</p>
          <p className="mt-2 text-2xl font-bold text-blue-950">3</p>
          <p className="mt-1 text-xs text-blue-600">Waiting to be sent</p>
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
          <p className="text-sm font-medium text-emerald-700">Sent</p>
          <p className="mt-2 text-2xl font-bold text-emerald-950">12</p>
          <p className="mt-1 text-xs text-emerald-600">Sent successfully</p>
        </div>

        <div className="rounded-xl border border-rose-100 bg-rose-50 p-4">
          <p className="text-sm font-medium text-rose-700">Failed</p>
          <p className="mt-2 text-2xl font-bold text-rose-950">1</p>
          <p className="mt-1 text-xs text-rose-600">Needs attention</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-slate-900">Schedule history</h3>
            <p className="mt-0.5 text-sm text-slate-500">
              Review upcoming and previously sent notifications.
            </p>
          </div>

          <select
            defaultValue=""
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            aria-label="Filter scheduled notifications by status"
          >
            <option value="">All statuses</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="PROCESSING">Processing</option>
            <option value="SENT">Sent</option>
            <option value="FAILED">Failed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-white text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Notification</th>
                <th className="px-5 py-3 font-semibold">Recipients</th>
                <th className="px-5 py-3 font-semibold">Scheduled for</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr className="transition hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">Monthly maintenance update</p>
                  <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                    The platform will be under maintenance tonight.
                  </p>
                </td>
                <td className="px-5 py-4">24 users</td>
                <td className="px-5 py-4 whitespace-nowrap">29 Nov 2026, 6:30 PM</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-700">
                    Scheduled
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    className="font-medium text-rose-600 transition hover:text-rose-700"
                  >
                    Cancel
                  </button>
                </td>
              </tr>

              <tr className="transition hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">New policy announcement</p>
                  <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                    Please review the updated notification policy.
                  </p>
                </td>
                <td className="px-5 py-4">8 users</td>
                <td className="px-5 py-4 whitespace-nowrap">28 Nov 2026, 2:15 PM</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                    Sent
                  </span>
                </td>
                <td className="px-5 py-4 text-right text-sm text-slate-400">—</td>
              </tr>

              <tr className="transition hover:bg-slate-50">
                <td className="px-5 py-4">
                  <p className="font-medium text-slate-900">Reminder: profile completion</p>
                  <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                    Complete your profile details before the deadline.
                  </p>
                </td>
                <td className="px-5 py-4">1 user</td>
                <td className="px-5 py-4 whitespace-nowrap">27 Nov 2026, 10:00 AM</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700">
                    Failed
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    className="font-medium text-slate-600 transition hover:text-slate-900"
                  >
                    View details
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>Showing 1–3 of 16 scheduled notifications</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-400"
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-lg border border-slate-300 px-3 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ScheduledNotification;
