// General helper / utility functions

export function formatCurrency(amount) {
  return `Rs. ${Number(amount).toLocaleString('en-PK')}`;
}

export function generateOrderId() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${year}-${random}`;
}

export function generateReservationId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `RES-${random}`;
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatDateTime(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export const timeSlots = [
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM',
  '11:00 PM', '11:30 PM', '12:00 AM', '12:30 AM', '1:00 AM', '1:30 AM', '2:00 AM',
];

export const orderStatusFlow = ['placed', 'preparing', 'ready', 'served'];

export const statusColors = {
  placed: 'bg-blue-100 text-blue-700 border-blue-300',
  preparing: 'bg-amber-100 text-amber-700 border-amber-300',
  ready: 'bg-green-100 text-green-700 border-green-300',
  served: 'bg-purple-100 text-purple-700 border-purple-300',
  cancelled: 'bg-red-100 text-red-700 border-red-300',
  confirmed: 'bg-green-100 text-green-700 border-green-300',
  pending: 'bg-amber-100 text-amber-700 border-amber-300',
};
