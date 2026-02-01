import { useEffect } from 'react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
    message: string;
    type: ToastType;
    onClose: () => void;
    duration?: number;
}

export default function Toast({ message, type, onClose, duration = 5000 }: ToastProps) {
    useEffect(() => {
        if (duration > 0) {
            const timer = setTimeout(onClose, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, onClose]);

    const getToastStyles = () => {
        switch (type) {
            case 'success':
                return 'bg-emerald-500/10 border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.2)]';
            case 'error':
                return 'bg-red-500/10 border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.2)]';
            case 'warning':
                return 'bg-amber-500/10 border-amber-500/30 shadow-[0_0_30px_rgba(245,158,11,0.2)]';
            case 'info':
                return 'bg-blue-500/10 border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.2)]';
        }
    };

    const getIcon = () => {
        switch (type) {
            case 'success':
                return '🎉';
            case 'error':
                return '⚠️';
            case 'warning':
                return '⚡';
            case 'info':
                return 'ℹ️';
        }
    };

    const getTextColor = () => {
        switch (type) {
            case 'success':
                return 'text-emerald-300';
            case 'error':
                return 'text-red-300';
            case 'warning':
                return 'text-amber-300';
            case 'info':
                return 'text-blue-300';
        }
    };

    return (
        <div
            className={`fixed top-24 right-4 z-[100] p-5 rounded-2xl backdrop-blur-sm border-2 ${getToastStyles()} animate-slideInRight max-w-md`}
            role="alert"
        >
            <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{getIcon()}</span>
                <div className="flex-1">
                    <p className={`${getTextColor()} font-semibold text-base`}>{message}</p>
                </div>
                <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-white transition-colors flex-shrink-0"
                    aria-label="Close notification"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
