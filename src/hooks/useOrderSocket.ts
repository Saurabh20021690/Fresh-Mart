import { useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import { useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

let socket: Socket | null = null;

export function useOrderSocket(orderId: string | null) {
  const qc = useQueryClient();

  useEffect(() => {
    if (!orderId) return;

    socket = io(import.meta.env.VITE_API_BASE_URL, {
      auth: { token: useAuthStore.getState().accessToken },
      transports: ['websocket'],
    });

    socket.emit('join_order_room', orderId);

    socket.on('order_status_updated', (data: { orderId: string; status: string }) => {
      if (data.orderId === orderId) {
        // Since we are not using react-query for the orders list in Orders.tsx yet, 
        // we might just trigger a toast, but invalidating ['order', orderId] is good practice.
        qc.invalidateQueries({ queryKey: ['order', orderId] });
        qc.invalidateQueries({ queryKey: ['orders'] }); // If we start using it.
        toast.success(`Order status updated: ${data.status}`);
      }
    });

    return () => {
      socket?.emit('leave_order_room', orderId);
      socket?.disconnect();
      socket = null;
    };
  }, [orderId, qc]);
}
