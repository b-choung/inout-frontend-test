import type { ToastOptions } from "react-hot-toast";

export const TOAST_OPTIONS = {
  containerStyle: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "230px",
    height: "40px",
  },
  toastOptions: {
    duration: 2500,
    position: "bottom-center",
    style: {
      background: "rgba(0, 0, 0, 0.75)",
      color: "#fff",
      borderRadius: "5px",
      width: "230px",
      height: "40px",
      fontSize: "14px",
      lineHeight: "150%",
      letterSpacing: "-0.5px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    icon: null,
  },
} as ToastOptions;
