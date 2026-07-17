import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdArrowBack, MdRestaurantMenu, MdReceiptLong, MdEventNote, MdBarChart } from 'react-icons/md';
import { GiCoffeeCup } from 'react-icons/gi';
import { useOrders } from '../context/OrderContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { menuItems as defaultMenuItems } from '../data/menuData';
import { formatCurrency, formatDateTime, orderStatusFlow, statusColors, classNames } from '../utils/helpers';
import CountUp from '../components/common/CountUp';
import Button from '../components/ui/Button';

const TABS = [
  { id: 'overview', label: 'Overview', icon: MdBarChart },
  { id: 'orders', label: 'Orders', icon: MdReceiptLong },
  { id: 'reservations', label: 'Reservations', icon: MdEventNote },
  { id: 'menu', label: 'Menu', icon: MdRestaurantMenu },
];

export default function Dashboard() {
  const { orders, reservations, advanceOrderStatus, cancelOrder, setOrderStatus } = useOrders();
  const [menuAvailability, setMenuAvailability] = useLocalStorage(
    'chaigpt_menu_availability',
    Object.fromEntries(defaultMenuItems.map((m) => [m.id, m.isAvailable]))
  );
  const [tab, setTab] = useState('overview');

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0),
    [orders]
  );
  const activeOrders = orders.filter((o) => !['served', 'cancelled'].includes(o.status)).length;

  const toggleAvailability = (id) => {
    setMenuAvailability((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-cafe-bg dark:bg-dark-bg pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <GiCoffeeCup className="text-3xl text-cafe-primary dark:text-dark-primary" />
            <div>
              <h1 className="font-heading text-2xl font-bold text-cafe-secondary dark:text-white">Staff Dashboard</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">ChaiGPT Café — Management Console</p>
            </div>
          </div>
          <Link to="/">
            <Button variant="outline" icon={MdArrowBack} size="sm">Back to Site</Button>
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 border-b border-black/10 dark:border-white/10 pb-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={classNames(
                'flex items-center gap-2 px-4 py-2.5 rounded-t-lg font-medium text-sm transition-colors',
                tab === id
                  ? 'bg-white dark:bg-dark-secondary text-cafe-primary dark:text-dark-primary border-b-2 border-cafe-primary dark:border-dark-primary'
                  : 'text-gray-500 dark:text-gray-400 hover:text-cafe-primary dark:hover:text-dark-primary'
              )}
            >
              <Icon /> {label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Orders', value: orders.length, suffix: '' },
              { label: 'Active Orders', value: activeOrders, suffix: '' },
              { label: 'Reservations', value: reservations.length, suffix: '' },
              { label: 'Revenue', value: totalRevenue, suffix: '', isCurrency: true },
            ].map((stat) => (
              <div key={stat.label} className="bg-white dark:bg-dark-secondary/60 rounded-2xl p-6 shadow-md">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
                <p className="font-heading text-3xl font-extrabold text-cafe-primary dark:text-dark-primary">
                  {stat.isCurrency ? formatCurrency(stat.value) : <CountUp value={stat.value} />}
                </p>
              </div>
            ))}

            <div className="sm:col-span-2 lg:col-span-4 bg-white dark:bg-dark-secondary/60 rounded-2xl p-6 shadow-md">
              <h3 className="font-heading font-bold text-lg text-cafe-secondary dark:text-white mb-4">Recent Orders</h3>
              {orders.length === 0 ? (
                <p className="text-gray-400 text-sm">No orders yet.</p>
              ) : (
                <div className="space-y-3">
                  {orders.slice(0, 5).map((o) => (
                    <div key={o.id} className="flex items-center justify-between text-sm border-b border-black/5 dark:border-white/10 pb-3">
                      <div>
                        <p className="font-medium text-cafe-secondary dark:text-white">{o.id} — {o.customerName}</p>
                        <p className="text-gray-400 text-xs">{formatDateTime(o.createdAt)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-cafe-primary dark:text-dark-primary">{formatCurrency(o.total)}</span>
                        <span className={classNames('px-2.5 py-1 rounded-full text-xs font-medium border capitalize', statusColors[o.status])}>
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'orders' && (
          <div className="bg-white dark:bg-dark-secondary/60 rounded-2xl shadow-md overflow-hidden">
            {orders.length === 0 ? (
              <p className="text-gray-400 text-sm p-8 text-center">No orders placed yet. Orders from customers will appear here.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-cafe-accent/40 dark:bg-white/5 text-left text-cafe-secondary dark:text-white">
                      <th className="p-4 font-semibold">Order</th>
                      <th className="p-4 font-semibold">Customer</th>
                      <th className="p-4 font-semibold">Items</th>
                      <th className="p-4 font-semibold">Total</th>
                      <th className="p-4 font-semibold">Status</th>
                      <th className="p-4 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <motion.tr layout key={o.id} className="border-t border-black/5 dark:border-white/10">
                        <td className="p-4 font-medium text-cafe-secondary dark:text-white whitespace-nowrap">{o.id}</td>
                        <td className="p-4 text-gray-600 dark:text-gray-300">{o.customerName}<br /><span className="text-xs text-gray-400">{o.phone}</span></td>
                        <td className="p-4 text-gray-500 dark:text-gray-400">{o.items.length} item(s)</td>
                        <td className="p-4 font-semibold text-cafe-primary dark:text-dark-primary whitespace-nowrap">{formatCurrency(o.total)}</td>
                        <td className="p-4">
                          <span className={classNames('px-2.5 py-1 rounded-full text-xs font-medium border capitalize', statusColors[o.status])}>
                            {o.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            {orderStatusFlow.indexOf(o.status) < orderStatusFlow.length - 1 && o.status !== 'cancelled' && (
                              <button
                                onClick={() => advanceOrderStatus(o.id)}
                                className="text-xs font-medium text-cafe-primary dark:text-dark-primary hover:underline"
                              >
                                Advance
                              </button>
                            )}
                            {o.status !== 'cancelled' && o.status !== 'served' && (
                              <button
                                onClick={() => cancelOrder(o.id)}
                                className="text-xs font-medium text-red-500 hover:underline"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'reservations' && (
          <div className="bg-white dark:bg-dark-secondary/60 rounded-2xl shadow-md overflow-hidden">
            {reservations.length === 0 ? (
              <p className="text-gray-400 text-sm p-8 text-center">No reservations yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-cafe-accent/40 dark:bg-white/5 text-left text-cafe-secondary dark:text-white">
                      <th className="p-4 font-semibold">ID</th>
                      <th className="p-4 font-semibold">Name</th>
                      <th className="p-4 font-semibold">Guests</th>
                      <th className="p-4 font-semibold">Date & Time</th>
                      <th className="p-4 font-semibold">Occasion</th>
                      <th className="p-4 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((r) => (
                      <tr key={r.id} className="border-t border-black/5 dark:border-white/10">
                        <td className="p-4 font-medium text-cafe-secondary dark:text-white">{r.id}</td>
                        <td className="p-4 text-gray-600 dark:text-gray-300">{r.name}<br /><span className="text-xs text-gray-400">{r.phone}</span></td>
                        <td className="p-4 text-gray-500 dark:text-gray-400">{r.guests}</td>
                        <td className="p-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">{r.date} · {r.time}</td>
                        <td className="p-4 text-gray-500 dark:text-gray-400">{r.occasion}</td>
                        <td className="p-4">
                          <span className={classNames('px-2.5 py-1 rounded-full text-xs font-medium border capitalize', statusColors[r.status])}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {tab === 'menu' && (
          <div className="bg-white dark:bg-dark-secondary/60 rounded-2xl shadow-md p-4 sm:p-6">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Toggle item availability (demo only — resets menu display availability).</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {defaultMenuItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3 border border-black/5 dark:border-white/10 rounded-xl p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-cafe-secondary dark:text-white truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.category}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleAvailability(item.id)}
                    className={classNames(
                      'relative w-11 h-6 rounded-full transition-colors flex-shrink-0',
                      menuAvailability[item.id] ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                    )}
                    aria-label={`Toggle availability for ${item.name}`}
                  >
                    <span
                      className={classNames(
                        'absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform',
                        menuAvailability[item.id] ? 'translate-x-[22px]' : 'translate-x-0.5'
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
