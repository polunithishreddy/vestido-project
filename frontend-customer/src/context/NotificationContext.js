import React, { createContext, useState, useCallback } from 'react';

export const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
    const [message, setMessage] = useState('');
    const [isVisible, setIsVisible] = useState(false);

    const showNotification = useCallback((msg) => {
        setMessage(msg);
        setIsVisible(true);
        setTimeout(() => {
            setIsVisible(false);
        }, 3000);
    }, []);

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {isVisible && <div className="notification show">{message}</div>}
        </NotificationContext.Provider>
    );
};