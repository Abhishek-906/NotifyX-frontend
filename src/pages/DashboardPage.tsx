import { useState, useEffect } from "react";
import { getChildCount, getDashboardSummary } from '../services/user.api';
import { getCurrentUser } from '../utils/auth';
import { useSelector } from "react-redux";
import type { RootState } from ".././app/store";
import { useNavigate } from 'react-router-dom';
import { recentSendNotifications, getNotifications } from '../services/notification.api';
import type { IRecentNotificationsReceived, IRecentNotificationsSend } from '../services/notification.api';
import { getAudit } from '../services/audit.api';

interface IDashboardSummary {
  activeChilds: number,
  blockedChilds: number,
  unreadNotifications: number
}

interface IAuditUser {
  _id: string;
  fullName: string;
  role: string;
}

interface IRecentActivity {
  _id: string,
  actorUserId: IAuditUser;
  action: string;
  targetUserId: IAuditUser | null;
  metadata: Record<string, unknown>;
  createdAt: string;
}

function DashboardPage() {
  const [totalAdmins, setTotalAdmins] = useState(0);
  const [dashboardSummaryData, setDashboardSummaryData] = useState<IDashboardSummary | null>(null);
  const [recentNotificationsSend, setRecentNotificationsSend] = useState<IRecentNotificationsSend[]>([]);
  const [recentNotificationsReceived, setRecentNotificationsReceived] = useState<IRecentNotificationsReceived[]>([]);
  const notifications = useSelector(
    (state: RootState) => state.notification.notifications);
  const [recentActivity, setRecentActivity] = useState<IRecentActivity[]>([]);

  const loggedInUser = getCurrentUser();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdminCount = async () => {
      try {
        const res = await getChildCount();
        setTotalAdmins(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    const fetchRecentActivity = async () => {
      try {
        const res = await getAudit(1, 5);
        setRecentActivity(res.data.data.audits);
      } catch (err) {
        console.log(err);
      }
    }

    if (loggedInUser.role != 'USER') {
      fetchAdminCount();
      fetchRecentActivity();
    }
  }, [loggedInUser.role]);

  useEffect(() => {
    const getDashboardAllSummary = async () => {
      try {
        const res = await getDashboardSummary();
        setDashboardSummaryData(res.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    getDashboardAllSummary();
  }, [notifications]);

  useEffect(() => {
    const getRecentNotifications = async () => {
      try {

        if (loggedInUser.role != 'USER') {
          const getRecentNotifications = await recentSendNotifications();
          setRecentNotificationsSend(getRecentNotifications.data.data);
        } else {
          const res = await getNotifications();
          console.log("res i get is:", res.data.data.notifications);
          setRecentNotificationsReceived(res.data.data.notifications);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getRecentNotifications();
  }, [loggedInUser.role]);

  return (
    <div className="min-h-screen bg-slate-50 p-5 md:p-8">
      <section className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 px-6 py-7 text-white shadow-lg md:px-8">
        <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-blue-100">NOTIFYX</p>
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">Dashboard</h1>
            <p className="mt-2 text-sm text-blue-100 md:text-base">Monitor your organization, users, and notification activity.</p>
          </div>
          <span className="w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium">Organization overview</span>
        </div>
      </section>

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {loggedInUser.role != 'USER' && (
          <article className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{loggedInUser.role == 'SUPERADMIN' ? "Total Admins" : " Total Users"}</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{totalAdmins}</p>
              </div>
              <span className="rounded-xl bg-blue-100 p-3 text-xl">👥</span>
            </div>
          </article>
        )}
        {loggedInUser.role != 'USER' && (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Active Accounts</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{dashboardSummaryData?.activeChilds}</p>
              </div>
              <span className="rounded-xl bg-emerald-100 p-3 text-xl">✓</span>
            </div>
          </article>
        )}

        {loggedInUser.role != 'SUPERADMIN' && (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div onClick={() => { navigate('/notification') }} className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Unread Notifications</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{dashboardSummaryData?.unreadNotifications}</p>
              </div>
              <span className="rounded-xl bg-amber-100 p-3 text-xl">🔔</span>
            </div>
          </article>
        )}

        {loggedInUser.role != 'USER' && (
          <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Blocked Accounts</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{dashboardSummaryData?.blockedChilds}</p>
              </div>
              <span className="rounded-xl bg-rose-100 p-3 text-xl">🛡️</span>
            </div>
          </article>
        )}
      </section>


      <section className="grid grid-cols-1 gap-6 xl:grid-cols-5"  >
        {loggedInUser.role != 'USER' && (
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2" onClick={() => { navigate('/activityLog') }} >
            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
                <p className="mt-1 text-sm text-slate-500">Latest organization updates</p>
              </div>
              <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                Latest 5
              </span>
            </div>

            {recentActivity.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-9 text-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-lg">
                  ◷
                </span>
                <p className="mt-3 text-sm font-semibold text-slate-700">No recent activity yet</p>
                <p className="mx-auto mt-1 max-w-[230px] text-xs leading-5 text-slate-500">
                  Account and notification actions will appear here.
                </p>
              </div>
            ) : (
              <div className="relative space-y-5 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-px before:bg-slate-200">
                {recentActivity.map((activity) => {
                const target = activity.targetUserId;
                const activityIcon =
                  activity.action === "ACCOUNT_CREATED"
                    ? "＋"
                    : activity.action === "ACCOUNT_BLOCKED"
                      ? "⊘"
                      : activity.action === "ACCOUNT_UNBLOCKED"
                        ? "✓"
                        : "✉";

                const activityText =
                  activity.action === "ACCOUNT_CREATED" && target
                    ? `${activity.actorUserId.fullName} created ${target.role} account ${target.fullName}`
                    : activity.action === "ACCOUNT_BLOCKED" && target
                      ? `${activity.actorUserId.fullName} blocked ${target.role} account ${target.fullName}`
                      : activity.action === "ACCOUNT_UNBLOCKED" && target
                        ? `${activity.actorUserId.fullName} unblocked ${target.role} account ${target.fullName}`
                        : activity.action === "NOTIFICATION_SENT" && target
                          ? `${activity.actorUserId.fullName} sent a notification to ${target.fullName}`
                          : activity.action === "BULK_NOTIFICATION_SENT"
                            ? `${activity.actorUserId.fullName} sent a notification to multiple accounts`
                            : "Performed an action";
                return (
                  <div key={activity._id} className="relative flex gap-3">
                    <span className="z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-sm font-bold text-blue-700 shadow-sm">
                      {activityIcon}
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="text-sm font-medium leading-5 text-slate-800">
                        {activityText}
                      </p>
                      <p className="mt-1 text-xs font-medium text-slate-400">
                        {new Date(activity.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
                })}
              </div>
            )}


          </article>
        )}

        {loggedInUser.role != 'USER' ? (
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3"  >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Recent Notifications</h2>
                <p className="mt-1 text-sm text-slate-500">Recent Notification Deliveries</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                  <tr><th className="pb-3 font-semibold">Notification</th><th className="pb-3 font-semibold">Delivered To</th><th className="pb-3 font-semibold">Status</th><th className="pb-3 font-semibold">Sent At</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {
                    recentNotificationsSend.map((notification) => (
                      <tr key={notification._id} ><td className="py-4 font-medium text-slate-800">{notification.title}</td><td className="py-4">{notification.receiverUserId.fullName}</td><td className="py-4">{notification.isRead ? 'Read' : 'Unread'}</td><td className="py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{new Date(notification.createdAt).toLocaleString()}</span></td></tr>
                    ))
                  }
                </tbody>
              </table>
            </div>
          </article>
        ) :
          (
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3"  >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Recent Notifications</h2>
                  <p className="mt-1 text-sm text-slate-500">Recent Notifications Received</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                    <tr><th className="pb-3 font-semibold">Notification</th><th className="pb-3 font-semibold">Sent By</th><th className="pb-3 font-semibold">Status</th><th className="pb-3 font-semibold">Received At</th></tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {
                      recentNotificationsReceived.map((notification) => (
                        <tr key={notification._id} ><td className="py-4 font-medium text-slate-800">{notification.title}</td><td className="py-4">{notification.senderUserId.fullName}</td><td className="py-4">{notification.isRead ? 'Read' : 'Unread'}</td><td className="py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{new Date(notification.createdAt).toLocaleString()}</span></td></tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </article>
          )}
      </section>
    </div>
  );
}

export default DashboardPage;

