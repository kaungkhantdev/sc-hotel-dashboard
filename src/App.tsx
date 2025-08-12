import { ThemeProvider } from "./components/common/ThemeProvider";
import { Toaster } from "./components/ui/sonner";
import { AuthProvider } from "./contexts";
import { Routes } from "./router/routes";
import ReduxProvider from "./store/redux/reduxProvider";

export default function App() {
  return (
    <ReduxProvider>
      <AuthProvider>
        <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
          <Routes />
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </AuthProvider>
    </ReduxProvider>
    
  )
}
