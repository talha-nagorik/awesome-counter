import Navigation from "./Navigation.jsx";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        {children}
      </div>
    </div>
  );
}
