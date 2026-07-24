function Test1() {
  return (
    <>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>
      
      <div className="p-5">
        <div className="flex flex-row text-white font-bold">
          <div className="basis-1/4 bg-sky-500 p-5">01</div>
          <div className="basis-1/4 bg-sky-600 text-left">02</div>
          <div className="basis-1/2 bg-sky-900 text-right">03</div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-row text-white font-bold">
          <div className="lg:basis-1/4 sm:basis-1/3 basis-1/3 bg-sky-500 p-5">01</div>
          <div className="lg:basis-1/4 sm:basis-1/3 basis-1/3 bg-sky-600 text-left p-5">02</div>
          <div className="lg:basis-1/2 sm:basis-1/3 basis-1/3 bg-sky-900 text-right p-5">03</div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-row-reverse text-white font-bold ">
          <div className="p-2 bg-red-500">01</div>
          <div className="p-2 bg-red-400">02</div>
          <div className="p-2 bg-red-500">03</div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-col text-white font-bold">
          <div className="p-2 bg-green-500">01</div>
          <div className="p-2 bg-green-400">02</div>
          <div className="p-2 bg-green-500">03</div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-row text-white font-bold hover:flex-col">
          <div className="p-2 bg-green-500 text-black">01</div>
          <div className="p-2 bg-green-400 text-black">02</div>
          <div className="p-2 bg-green-500 text-black">03</div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap text-white font-bold">
          <div className="p-2 bg-red-500 text-2xl size-40">01</div>
          <div className="p-2 bg-red-400 text-2xl size-40">02</div>
          <div className="p-2 bg-red-500 text-2xl size-40">03</div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex flex-row text-black font-bold">
          <div className="flex-none w-14 bg-green-500">01</div>
          {/* แก้จาก basic เป็น basis */}
          <div className="grow h-14 bg-green-200 basis-1/3">02</div>
          <div className="grow h-14 bg-green-300 basis-2/3">03</div>
          <div className="flex-none w-14 h-14 bg-green-500">03</div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 text-black">
        <div className="bg-purple-500">01</div>
        <div className="bg-purple-500">02</div>
        <div className="bg-purple-500">03</div>
        <div className="bg-purple-500">04</div>
        <div className="bg-purple-500">05</div>
        <div className="bg-purple-500">06</div>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-3 gap-4 text-black">
          <div className="bg-red-500">01</div>
          <div className="bg-red-500">01</div>
          <div className="bg-red-500">01</div>
          <div className="col-span-2 bg-red-500">04</div>
          <div className="bg-red-500">01</div>
          <div className="bg-red-500">01</div>
          <div className="col-span-2 bg-red-500">07</div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-4 text-black">
        <div className="col-start-2 col-span-4 bg-sky-500">01</div>
        <div className="col-start-1 col-span-4 bg-sky-500">02</div>
        <div className="col-start-7 col-span-2 bg-sky-500">03</div>
        <div className="col-start-1 col-span-7 bg-sky-500">04</div>
      </div>

      <div className="flex justify-start bg-purple-500 text-black">
        <div className="p-2 bg-red-500">01</div>
        <div className="p-2 bg-red-500">02</div>
        <div className="p-2 bg-red-500">03</div>
      </div>

      <div className="flex justify-center bg-purple-500 text-black">
        <div className="p-2 bg-red-500">01</div>
        <div className="p-2 bg-red-500">02</div>
        <div className="p-2 bg-red-500">03</div>
      </div>

      <div className="flex justify-end bg-purple-500 text-black">
        <div className="p-2 bg-red-500">01</div>
        <div className="p-2 bg-red-500">02</div>
        <div className="p-2 bg-red-500">03</div>
      </div>

      <div className="p-5">
        <div className="flex items-start text-black">
          <div className="py-4 bg-red-500 w-40 m-2">01</div>
          <div className="py-12 bg-red-500 w-40 m-2">02</div>
          <div className="py-8 bg-red-500 w-40 m-2">03</div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center text-black">
          <div className="py-4 bg-red-500 w-40 m-2">01</div>
          <div className="py-12 bg-red-500 w-40 m-2">02</div>
          <div className="py-8 bg-red-500 w-40 m-2">03</div>
        </div>
      </div>
    </>
  );
}

export default Test1;