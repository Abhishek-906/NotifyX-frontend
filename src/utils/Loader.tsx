interface LoaderProps {
  size?: number;
  fullScreen?: boolean;
}

const Loader = ({ size = 40, fullScreen = false }: LoaderProps) => (
  <div
    className={
      fullScreen
        ? "fixed inset-0 z-50 flex items-center justify-center bg-white/70"
        : "flex items-center justify-center p-6"
    }
  >
    <div
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className="animate-spin rounded-full border-4 border-gray-200 border-t-blue-500"
    />
  </div>
);

export default Loader;