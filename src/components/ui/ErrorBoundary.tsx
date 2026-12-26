import { Component, type ErrorInfo, type ReactNode } from 'react';
import { PROFILE } from '../../data/profile';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('GP DIGITAL runtime error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#030712] text-slate-100 px-6 text-center">
          <img src={PROFILE.logoMark} alt={PROFILE.brandName} className="h-16 mb-6 opacity-90" />
          <h1 className="font-display text-2xl font-bold mb-2">Đã xảy ra sự cố hiển thị</h1>
          <p className="text-slate-400 mb-6 max-w-md">
            Vui lòng tải lại trang. Nếu lỗi vẫn tiếp tục, liên hệ {PROFILE.email}.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300 transition-colors"
          >
            Tải lại trang
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
