// src/components/Notifications.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getNotificationForUser,
  markNotificationAsRead,
  markAllNotificationsAsRead,
} from "../store/notification/notificationSlice";

const Notifications = () => {
  const dispatch = useDispatch();
  const { notifications, isLoading } = useSelector((s) => s.notification || {});

  const notifList = Array.isArray(notifications)
    ? notifications
    : Array.isArray(notifications?.data)
    ? notifications.data
    : [];

  useEffect(() => {
    dispatch(getNotificationForUser());
  }, [dispatch]);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-heading-color">Notifications</h1>
        {notifList.length > 0 && (
          <button
            className="px-4 py-2 rounded-lg bg-theme-color text-white hover:bg-color-danger transition"
            onClick={() => dispatch(markAllNotificationsAsRead())}
          >
            Mark all as read
          </button>
        )}
      </div>

      {isLoading ? (
        <p className="mt-4 text-body-text-color">Loading…</p>
      ) : notifList.length === 0 ? (
        <p className="mt-4 text-body-text-color">No notifications yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {notifList.map((n) => (
            <li
              key={n?._id}
              className="rounded-xl border border-border-info-color bg-theme-bg-light p-4 flex items-center justify-between"
            >
              <div>
                <p className="text-heading-color">{n?.title || "Notification"}</p>
                <p className="text-body-text-color text-sm">
                  {n?.message || n?.body || "—"}
                </p>
              </div>
              {!n?.isRead && (
                <button
                  className="px-3 py-2 rounded-lg border border-theme-color text-theme-color hover:bg-theme-color hover:text-white transition"
                  onClick={() => dispatch(markNotificationAsRead(n?._id))}
                >
                  Mark read
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;
