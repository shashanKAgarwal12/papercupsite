import machine from "@/components/blogdata/machine.json";
import Link from "next/link";
export default function about() {
  const items = machine.machine_data;

  return (
    <div className="h-full w-full cursor-pointer items-center justify-center p-[40px]">
      <div className="grid grid-cols-3 gap-4 h-full">
        {items.map((item, index) => (
          <div
            key={index}
            className="card bg-white rounded-[12px] border border-[#ddd] text-center transition-all duration-300 shadow-xl h-full space-y-2"
          >
            <Link href={item.url}>
              <div className="h-[80%] overflow-hidden p-[20px]">
                <img src={item.image} alt="images" />
              </div>
              <div className="h-[20%] p-6 bg-gray-100  ">
                <div className="text-lg font-semibold mb-2 text-center">
                  {item.name}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
