import { useState, useEffect } from "react";
import { getChildCount, getDashboardSummary } from '../services/user.api';
import { getCurrentUser } from '../utils/auth';
import { useSelector } from "react-redux";
import type { RootState } from ".././app/store";
import { useNavigate } from 'react-router-dom';
import { recentSendNotifications } from '../services/notification.api';
import type { IRecentNotifications } from '../services/notification.api';

interface IDashboardSummary {
  activeChilds: number,
  blockedChilds: number,
  unreadNotifications: number
}

function DashboardPage() {
  const [totalAdmins, setTotalAdmins] = useState(0);
  const [dashboardSummaryData, setDashboardSummaryData] = useState<IDashboardSummary | null>(null);
  const [recentNotifications, setRecentNotifications] = useState<IRecentNotifications[]>([]);
  const notifications = useSelector(
    (state: RootState) => state.notification.notifications);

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

    if (loggedInUser.role != 'USER') {
      fetchAdminCount();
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
          setRecentNotifications(getRecentNotifications.data.data);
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


      <section className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Recent Activity</h2>
              <p className="mt-1 text-sm text-slate-500">Latest organization updates</p>
            </div>
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-500">Demo</span>
          </div>

          <div className="space-y-5 border-l-2 border-slate-100 pl-5">
            <div className="relative"><span className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-blue-600" /><p className="text-sm font-medium text-slate-800">SuperAdmin created a new Admin account</p><p className="mt-1 text-xs text-slate-400">2 minutes ago</p></div>
            <div className="relative"><span className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-violet-500" /><p className="text-sm font-medium text-slate-800">Admin Sarah sent an event notification</p><p className="mt-1 text-xs text-slate-400">10 minutes ago</p></div>
            <div className="relative"><span className="absolute -left-[26px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" /><p className="text-sm font-medium text-slate-800">Admin John added five users</p><p className="mt-1 text-xs text-slate-400">1 hour ago</p></div>
          </div>
        </article>

        {loggedInUser.role != 'USER' && (
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-3">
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
                    recentNotifications.map((notification) => (
                      <tr  key={notification._id} ><td className="py-4 font-medium text-slate-800">{notification.title}</td><td className="py-4">{notification.receiverUserId.fullName}</td><td className="py-4">{notification.isRead ? 'Read' : 'Unread'}</td><td className="py-4"><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">{new Date(notification.createdAt).toLocaleString()}</span></td></tr>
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

