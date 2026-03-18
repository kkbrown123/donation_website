import "./alert.css";

interface AlertProps {
  title: string;
  message: string;
  type?: "success" | "error" | "warning" | "info";
  onClose: () => void;
}

const Alert = ({ title, message, type = "info", onClose }: AlertProps) => {
  return (
    <div className="alert-overlay">
      <div className={`alert-box ${type}`}>
        <div className="alert-header">
          <h3>{title}</h3>
          <button className="alert-close" onClick={onClose}>×</button>
        </div>

        <div className="alert-body">
          <p>{message}</p>
        </div>

        <div className="alert-footer">
          <button className="alert-btn" onClick={onClose}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default Alert;