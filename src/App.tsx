import { ThemeProvider } from "./components/common/ThemeProvider";
import { Routes } from "./router/routes";

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <Routes />
    </ThemeProvider>
  )
}
