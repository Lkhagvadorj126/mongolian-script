import dynamic from "next/dynamic";

export default function ug() {
  const Ug = dynamic(() => import("../components/Ug"), { ssr: false });
  return (
    <div>
      <Ug />
    </div>
  );
}
