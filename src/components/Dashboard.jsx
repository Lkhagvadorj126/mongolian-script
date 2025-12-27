import Exersices from "./Exersices";
import Nav from "./Nav";

export default function Dashboard() {
  return (
    <div>
      <div className="max-w-[1300px] m-auto px-4 py-4">
        <Nav />
      </div>
      <div className="p-6 m-6 border border-[#FCEDAD] rounded-2xl shadow-[0_10px_30px_rgba(252,237,173,0.45)] bg-white">
        <Exersices />
      </div>
    </div>
  );
}
