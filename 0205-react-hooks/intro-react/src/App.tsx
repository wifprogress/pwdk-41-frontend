import './App.css';

function HomePage() {
  return (
    <>
      <h1 className='text-red-500 text-2xl sm:text-yellow-500 md:text-blue-500 md:text-4xl lg:text-red-800'>Hello</h1>
      <h2 className='bg-red-500 pl-5 pt-5 pr-5 pb-10 m-10'>Hello</h2>

      {/* Grid */}
      <div className='grid grid-cols-1 grid-rows-3 gap-5 md:grid-cols-3 lg:grid-cols-5'>
        <div className='bg-red-300'>1</div>
        <div className='bg-red-300'>2</div>
        <div className='bg-red-300'>3</div>
        <div className='bg-red-300'>4</div>
        <div className='bg-red-300'>5</div>
      </div>

      {/* Flexbox */}
      <div className='flex justify-end items-center'>
        <h1 className='text-[240px] text-[#AA87AF]'>Hello World</h1>
      </div>

      <button className="btn bg-yellow-300 hover:bg-yellow-500">Error</button>
    </>
  );
}

export default HomePage;
