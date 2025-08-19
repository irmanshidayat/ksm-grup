import React, { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './useAuth';

interface Notification {
  id: string;
  tenant_id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  category?: string;
  is_read: boolean;
  action_url?: string;
  created_at: string;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
}

type NotificationAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_NOTIFICATIONS'; payload: Notification[] }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'UPDATE_NOTIFICATION'; payload: { id: string; updates: Partial<Notification> } }
  | { type: 'MARK_AS_READ'; payload: string }
  | { type: 'MARK_ALL_AS_READ' }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' };

const initialState: NotificationState = {
  notifications: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
};

function notificationReducer(state: NotificationState, action: NotificationAction): NotificationState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
        unreadCount: action.payload.filter(n => !n.is_read).length,
        isLoading: false,
        error: null,
      };
    
    case 'ADD_NOTIFICATION':
      const newNotifications = [action.payload, ...state.notifications];
      return {
        ...state,
        notifications: newNotifications,
        unreadCount: newNotifications.filter(n => !n.is_read).length,
      };
    
    case 'UPDATE_NOTIFICATION':
      const updatedNotifications = state.notifications.map(notification =>
        notification.id === action.payload.id
          ? { ...notification, ...action.payload.updates }
          : notification
      );
      return {
        ...state,
        notifications: updatedNotifications,
        unreadCount: updatedNotifications.filter(n => !n.is_read).length,
      };
    
    case 'MARK_AS_READ':
      const markedNotifications = state.notifications.map(notification =>
        notification.id === action.payload
          ? { ...notification, is_read: true }
          : notification
      );
      return {
        ...state,
        notifications: markedNotifications,
        unreadCount: markedNotifications.filter(n => !n.is_read).length,
      };
    
    case 'MARK_ALL_AS_READ':
      const allReadNotifications = state.notifications.map(notification => ({
        ...notification,
        is_read: true,
      }));
      return {
        ...state,
        notifications: allReadNotifications,
        unreadCount: 0,
      };
    
    case 'REMOVE_NOTIFICATION':
      const filteredNotifications = state.notifications.filter(n => n.id !== action.payload);
      return {
        ...state,
        notifications: filteredNotifications,
        unreadCount: filteredNotifications.filter(n => !n.is_read).length,
      };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    default:
      return state;
  }
}

interface NotificationContextType {
  state: NotificationState;
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  removeNotification: (id: string) => Promise<void>;
  showNotification: (notification: Omit<Notification, 'id' | 'tenant_id' | 'user_id' | 'created_at' | 'is_read'>) => void;
  clearError: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);
  const { state: authState } = useAuth();

  // Fetch notifications on mount and when user changes
  useEffect(() => {
    if (authState.isAuthenticated && authState.user) {
      fetchNotifications();
      
      // Set up polling for new notifications every 30 seconds
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [authState.isAuthenticated, authState.user?.id]);

  // Set up WebSocket connection for real-time notifications
  useEffect(() => {
    if (authState.isAuthenticated && authState.token) {
      const wsUrl = `${process.env.REACT_APP_WEBSOCKET_URL}/notifications?token=${authState.token}`;
      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        console.log('Notification WebSocket connected');
      };

      ws.onmessage = (event) => {
        try {
          const notification = JSON.parse(event.data);
          dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
          
          // Show browser notification if permission granted
          if (Notification.permission === 'granted') {
            new Notification(notification.title, {
              body: notification.message,
              icon: '/favicon.ico',
              tag: notification.id,
            });
          }
        } catch (error) {
          console.error('Failed to parse notification:', error);
        }
      };

      ws.onclose = () => {
        console.log('Notification WebSocket disconnected');
      };

      ws.onerror = (error) => {
        console.error('Notification WebSocket error:', error);
      };

      return () => {
        ws.close();
      };
    }
  }, [authState.isAuthenticated, authState.token]);

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const getApiEndpoint = () => {
    return authState.user?.role.level >= 50 
      ? process.env.REACT_APP_ADMIN_API_URL
      : process.env.REACT_APP_EMPLOYEE_API_URL;
  };

  const fetchNotifications = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const response = await axios.get(`${getApiEndpoint()}/notifications`);
      dispatch({ type: 'SET_NOTIFICATIONS', payload: response.data.notifications });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to fetch notifications';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      console.error('Failed to fetch notifications:', error);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await axios.patch(`${getApiEndpoint()}/notifications/${id}/read`);
      dispatch({ type: 'MARK_AS_READ', payload: id });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to mark notification as read';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      console.error('Failed to mark notification as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await axios.patch(`${getApiEndpoint()}/notifications/read-all`);
      dispatch({ type: 'MARK_ALL_AS_READ' });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to mark all notifications as read';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      console.error('Failed to mark all notifications as read:', error);
    }
  };

  const removeNotification = async (id: string) => {
    try {
      await axios.delete(`${getApiEndpoint()}/notifications/${id}`);
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
    } catch (error: any) {
      const errorMessage = error.response?.data?.detail || 'Failed to remove notification';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      console.error('Failed to remove notification:', error);
    }
  };

  const showNotification = (notification: Omit<Notification, 'id' | 'tenant_id' | 'user_id' | 'created_at' | 'is_read'>) => {
    // Create a temporary notification for immediate display
    const tempNotification: Notification = {
      id: `temp-${Date.now()}`,
      tenant_id: authState.user?.tenant_id || '',
      user_id: authState.user?.id || '',
      created_at: new Date().toISOString(),
      is_read: false,
      ...notification,
    };

    dispatch({ type: 'ADD_NOTIFICATION', payload: tempNotification });

    // Show browser notification if permission granted
    if (Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/favicon.ico',
        tag: tempNotification.id,
      });
    }

    // Auto-remove temporary notification after 5 seconds
    setTimeout(() => {
      dispatch({ type: 'REMOVE_NOTIFICATION', payload: tempNotification.id });
    }, 5000);
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: NotificationContextType = {
    state,
    notifications: state.notifications,
    unreadCount: state.unreadCount,
    isLoading: state.isLoading,
    error: state.error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    removeNotification,
    showNotification,
    clearError,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

// Convenience hook for showing notifications
export const useNotify = () => {
  const { showNotification } = useNotifications();
  
  return {
    success: (title: string, message: string, actionUrl?: string) => 
      showNotification({ title, message, type: 'success', action_url: actionUrl }),
    
    error: (title: string, message: string, actionUrl?: string) => 
      showNotification({ title, message, type: 'error', action_url: actionUrl }),
    
    warning: (title: string, message: string, actionUrl?: string) => 
      showNotification({ title, message, type: 'warning', action_url: actionUrl }),
    
    info: (title: string, message: string, actionUrl?: string) => 
      showNotification({ title, message, type: 'info', action_url: actionUrl }),
  };
};

export default useNotifications;
