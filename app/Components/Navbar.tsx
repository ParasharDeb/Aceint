export default function Navbar() {
  return (
    <div className="w-full  bg-white border-b border-neutral-200 flex items-center justify-between px-5 py-8" style={{ height: "46px" }}>
      {/* Left nav */}
      <div className="flex">
        <div className="border-r border-neutral-200 px-10 py-2 text-xs font-bold tracking-wide text-black">SHOP ALL</div>
        <div className="border-r border-neutral-200 px-10 py-2 text-xs font-bold tracking-wide text-black">ETHOS</div>
        <div className="border-r border-neutral-200 px-10 py-2 text-xs font-bold tracking-wide text-black">SHIPPING</div>
      </div>
      <div className="text-black">
        AceInt
      </div>
      {/* Right nav */}
      <div className="flex">
        <div className="border-r border-neutral-200 px-10 py-2 text-xs font-bold tracking-wide text-black">FAQ</div>
        <div className="border-r border-neutral-200 px-10 py-2 text-xs font-bold tracking-wide flex items-center gap-1 text-black">
          LOG IN
        </div>
        <div className="px-6 py-2 text-xs font-bold tracking-wide flex items-center gap-1 text-black">
          CART
        </div>
      </div>
    </div>
  );
}
