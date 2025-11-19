export default function Loading() {
  return (
    <div className="flex justify-center items-center h-[calc(100vh-78px)]">
      <div className="relative">
        <p className="text-[#6b63ff] font-bold">LOADING</p>
        <div className="absolute top-0 right-0 translate-x-full -translate-y-[20%] flex size-2.5">
          <div className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8985ff] opacity-75"></div>
          <div className="relative inline-flex size-2.5 rounded-full bg-[#6b63ff]"></div>
        </div>
      </div>
    </div>
  );
}
