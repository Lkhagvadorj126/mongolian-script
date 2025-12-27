import "../styles/globals.css";
import { DataProvider } from "@/context/DataContext";
import { UserProvider } from "@/context/UserContext";

export default function App({ Component, pageProps }) {
  return (
    <DataProvider>
      <UserProvider>
        <Component {...pageProps} />
      </UserProvider>
    </DataProvider>
  );
}
