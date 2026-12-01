import { useEffect, useState } from "react";
import { getAudit } from '../services/audit.api';


interface IUserDetail {
  _id: string,
  fullName: string,
  role: string,
  email: string
}
interface IAudit {
  _id: string,
  actorUserId: IUserDetail,
  action: string,
  targetUserId: IUserDetail | null,
  metadata: Record<string, unknown>,
  createdAt: string,
  updatedAt: string
}
interface IPagination {
  page: number,
  limit: number,
  total: number,
  totalPages: number
}

const formatDateForApi = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getDateRange = (range: string) => {
  if (!range) return { from: undefined, to: undefined };

  const today = new Date();
  const from = new Date(today);

  switch (range) {
    case "7d":
      from.setDate(today.getDate() - 6);
      break;
    case "14d":
      from.setDate(today.getDate() - 13);
      break;
    case "30d":
      from.setDate(today.getDate() - 29);
      break;
    case "3m":
      from.setMonth(today.getMonth() - 3);
      break;
  }

  return { from: formatDateForApi(from), to: formatDateForApi(today) };
};

function ActivityLogPage() {
  const [audits, setAudits] = useState<IAudit[]>([]);
  const [pagination, setPagination] = useState<IPagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [activity, setActivity] = useState('');
  const [dateRange, setDateRange] = useState('');

  const startActivity =
    pagination.total === 0
      ? 0
      : (pagination.page - 1) * pagination.limit + 1;

  const endActivity = Math.min(
    pagination.page * pagination.limit,
    pagination.total
  );


  useEffect(() => {
    const fetchAudit = async () => {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        const { from, to } = getDateRange(dateRange);
        const res = await getAudit(page, limit, activity, from, to);
        setAudits(res.data.data.audits);
        setPagination(res.data.data.pagination);
      } catch (error) {
        console.error("Failed to fetch activity log:", error);
        setAudits([]);
        setPagination({ page, limit, total: 0, totalPages: 1 });
        setErrorMessage("Unable to load the activity log. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }
    fetchAudit();
  }, [page, limit, activity, dateRange])

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-blue-600">ORGANIZATION HISTORY</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Activity Log
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Review important account and notification actions in your organization.
          </p>
        </div>
        <div className="rounded-xl bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">
          Latest activity first
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">All Activity</h2>
            <p className="mt-1 text-sm text-slate-500">
              A record of account management and notification activity.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {/* <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm"
            >
              All actions
            </button> */}
            <select
              value={activity}
              onChange={(e) => {
                setActivity(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm"
            >
              <option value="">All actions</option>
              <option value="ACCOUNT_CREATED">Create User</option>  
              <option value="NOTIFICATION_SENT">Send Notification</option>
              <option  value="ACCOUNT_BLOCKED">Block</option>
              <option  value="ACCOUNT_UNBLOCKED">UnBlock</option>
              <option value="BULK_NOTIFICATION_SENT">Send Bulk Notification</option>
            </select>
            <select
              value={dateRange}
              onChange={(e) => {
                setDateRange(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 shadow-sm"
            >
              <option value="">All dates</option>
              <option value="today">Today</option>
              <option value="7d">Last 7 days</option>
              <option value="14d">Last 2 weeks</option>
              <option value="30d">Last 30 days</option>
              <option value="3m">Last 3 months</option>
            </select>
          </div>
        </div>

        <div className="min-h-[420px] overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Action</th>
                <th className="px-6 py-4 font-semibold">Performed By</th>
                <th className="px-6 py-4 font-semibold">Target</th>
                <th className="px-6 py-4 font-semibold">Details</th>
                <th className="px-6 py-4 font-semibold">Date &amp; Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-600">


              {isLoading ? (
                Array.from({ length: limit }).map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="px-6 py-4">
                      <div className="h-6 w-28 rounded-full bg-slate-200" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 w-28 rounded bg-slate-200" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 w-32 rounded bg-slate-200" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 w-44 rounded bg-slate-200" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 w-36 rounded bg-slate-200" />
                    </td>
                  </tr>


                ))
              ) : errorMessage ? (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <p className="text-sm font-semibold text-rose-700">
                      {errorMessage}
                    </p>
                  </td>
                </tr>
              ) : audits.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <p className="text-sm font-semibold text-slate-700">
                      No activity found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Account and notification actions will appear here.
                    </p>
                  </td>
                </tr>
              ) : (
                audits.map((audit) => {
                  const targetName = audit.targetUserId?.fullName ?? "Multiple accounts";

                  const description =
                    audit.action === "ACCOUNT_CREATED"
                      ? `Created ${audit.targetUserId?.role ?? ""} account`
                      : audit.action === "ACCOUNT_BLOCKED"
                        ? `Blocked ${targetName}`
                        : audit.action === "ACCOUNT_UNBLOCKED"
                          ? `Unblocked ${targetName}`
                          : audit.action === "NOTIFICATION_SENT"
                            ? `Sent notification to ${targetName}`
                            : audit.action === "BULK_NOTIFICATION_SENT"
                              ? "Sent notification to multiple accounts"
                              : audit.action === "SCHEDULED_NOTIFICATION_CREATED"
                              ? "New notification scheduled"
                              : "Performed an action";

                  return (
                    <tr key={audit._id} className="hover:bg-slate-50">
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          {audit.action.replaceAll("_", " ")}
                        </span>
                      </td>

                      <td className="px-6 py-4 font-medium text-slate-800">
                        {audit.actorUserId.fullName}
                      </td>

                      <td className="px-6 py-4">
                        {targetName}
                      </td>

                      <td className="px-6 py-4">
                        {description}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-slate-500">
                        {new Date(audit.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {startActivity}–{endActivity}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {pagination.total}
            </span>{" "}
            activities
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-slate-500">
              Rows per page:
              <select
                value={limit}
                onChange={(event) => {
                  setLimit(Number(event.target.value));
                  setPage(1);
                }}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-700 shadow-sm outline-none"
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </label>

            <div className="h-6 w-px bg-slate-200" />

            <button
              type="button"
              disabled={pagination.page === 1}
              onClick={() => setPage((currentPage) => currentPage - 1)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm disabled:cursor-not-allowed disabled:text-slate-400"
            >
              ← Previous
            </button>

            <span className="text-sm font-medium text-slate-600">
              Page <span className="text-slate-900">{pagination.page}</span> of{" "}
              <span className="text-slate-900">{pagination.totalPages}</span>
            </span>

            <button
              type="button"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPage((currentPage) => currentPage + 1)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400"
            >
              Next →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ActivityLogPage;
