import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  Timestamp,
  onSnapshot,
  type DocumentData,
} from 'firebase/firestore'
import { db } from './config'

// ─── Types ───────────────────────────────────────────────
export interface Order {
  id?: string
  customerName: string
  customerPhone: string
  customerAddress: string
  items: CartItem[]
  totalAmount: number
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered' | 'cancelled'
  orderType: 'delivery' | 'pickup'
  notes?: string
  createdAt?: Timestamp
}

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image?: string
  category: string
}

export interface Reservation {
  id?: string
  guestName: string
  guestPhone: string
  guestEmail?: string
  date: string
  time: string
  guests: number
  specialRequests?: string
  status: 'pending' | 'confirmed' | 'cancelled'
  createdAt?: Timestamp
}

export interface MenuItem {
  id?: string
  name: string
  description: string
  price: number
  category: string
  image?: string
  isAvailable: boolean
  isFeatured?: boolean
  isSpicy?: boolean
  tags?: string[]
}

// ─── Orders ──────────────────────────────────────────────
export const createOrder = async (order: Omit<Order, 'id' | 'createdAt'>) => {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...order,
    createdAt: Timestamp.now(),
    status: 'pending',
  })
  return docRef.id
}

export const getOrders = async (): Promise<Order[]> => {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Order))
}

export const updateOrderStatus = async (id: string, status: Order['status']) => {
  await updateDoc(doc(db, 'orders', id), { status })
}

export const subscribeToOrders = (callback: (orders: Order[]) => void) => {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, snapshot => {
    const orders = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Order))
    callback(orders)
  })
}

// ─── Reservations ────────────────────────────────────────
export const createReservation = async (reservation: Omit<Reservation, 'id' | 'createdAt'>) => {
  const docRef = await addDoc(collection(db, 'reservations'), {
    ...reservation,
    createdAt: Timestamp.now(),
    status: 'pending',
  })
  return docRef.id
}

export const getReservations = async (): Promise<Reservation[]> => {
  const q = query(collection(db, 'reservations'), orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Reservation))
}

export const updateReservationStatus = async (id: string, status: Reservation['status']) => {
  await updateDoc(doc(db, 'reservations', id), { status })
}

export const subscribeToReservations = (callback: (reservations: Reservation[]) => void) => {
  const q = query(collection(db, 'reservations'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, snapshot => {
    const reservations = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Reservation))
    callback(reservations)
  })
}

// ─── Menu Items ──────────────────────────────────────────
export const getMenuItems = async (): Promise<MenuItem[]> => {
  const snapshot = await getDocs(collection(db, 'menuItems'))
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as MenuItem))
}

export const seedMenuItems = async (items: Omit<MenuItem, 'id'>[]) => {
  for (const item of items) {
    await addDoc(collection(db, 'menuItems'), item)
  }
}

// ─── Contact Messages ────────────────────────────────────
export const sendContactMessage = async (data: {
  name: string
  phone: string
  email?: string
  message: string
}) => {
  await addDoc(collection(db, 'messages'), {
    ...data,
    createdAt: Timestamp.now(),
    read: false,
  })
}
