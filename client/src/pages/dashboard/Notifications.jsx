import { useEffect, useState } from 'react';
import { getNotifications, markNotificationRead, markAllNotificationsRead, deleteNotification } from '../../api/notifications';
import { useToast } from '../../context/ToastContext';
import Icon from '../../components/ui/Icon';

export default function Notifications() {
  const { showToast } = useToast();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    getNotifications()
      .then((d) => setNotifications(d.notifications))
      .catch((err) => showToast(err.response?.data?.message || 'Could not load notifications.', 'error'))
      .finally(() => setLoading(false));
  }
  useEffect(load, []);

  async function handleRead(id) {
    try { await markNotificationRead(id); load(); }
    catch (err) { showToast(err.response?.data?.message || 'Could not update notification.', 'error'); }
  }
  async function handleReadAll() {
    try { await markAllNotificationsRead(); load(); }
    catch (err) { showToast(err.response?.data?.message || 'Could not update notifications.', 'error'); }
  }
  async function handleDelete(id) {
    try { await deleteNotification(id); load(); }
    catch (err) { showToast(err.response?.data?.message || 'Could not delete notification.', 'error'); }
  }

  return (
    <div>
      <div className="page-header">
        <div><h1>Notifications</h1><p>Weather, soil, disease, and market alerts for your farm.</p></div>
        <button className="btn btn-ghost" onClick={handleReadAll}>Mark all as read</button>
      </div>

      {loading && <div className="skeleton mt-16" style={{ height: 200 }} />}
      {!loading && notifications.length === 0 && <p className="text-soft mt-16">No notifications yet.</p>}

      <div className="card mt-16" style={{ padding: 0 }}>
        {notifications.map((n, i) => (
          <div key={n._id} className="flex-between" style={{ padding: '16px 20px', borderBottom: i < notifications.length - 1 ? '1px solid var(--line)' : 'none', opacity: n.read ? 0.6 : 1 }}>
            <div className="flex gap-12" style={{ alignItems: 'flex-start' }}>
              <span style={{ fontSize: 20 }}>{n.icon}</span>
              <div>
                <b style={{ fontSize: 14 }}>{n.title}</b>
                <p className="text-soft" style={{ fontSize: 13, marginTop: 2 }}>{n.message}</p>
                <span className="text-soft" style={{ fontSize: 11 }}>{new Date(n.createdAt).toLocaleString()}</span>
              </div>
            </div>
            <div className="flex gap-8">
              {!n.read && <button className="btn btn-ghost btn-sm" onClick={() => handleRead(n._id)}><Icon name="check" size={13} /></button>}
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(n._id)}><Icon name="trash" size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
