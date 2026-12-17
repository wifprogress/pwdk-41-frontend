import "./App.css";

function HomePage() {
  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Link</a>
            </li>
            <li>
              <details>
                <summary>Parent</summary>
                <ul className="bg-base-100 rounded-t-none p-2">
                  <li>
                    <a>Link 1</a>
                  </li>
                  <li>
                    <a>Link 2</a>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </div>

      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">Card Title</h2>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>

      <h1 className="text-red-500 text-2xl sm:text-yellow-500 md:text-blue-500 md:text4x1 lg:text-black">
        Hello
      </h1>
      <h2 className="bg-blue-400 pl-5 pt-2 pr-4 pb-10 m-10"></h2>

      {/* Grid */}
      <div className="grid gap-5 grid-cols-1 md:grid-cols-3 lg:grid-cols-5">
        <div className="bg-red-400">1</div>
        <div className="bg-green-600">2</div>
        <div className="bg-red-400">3</div>
        <div className="bg-green-600">4</div>
        <div className="bg-red-400">5</div>
        <div className="bg-green-600">6</div>
        <div className="bg-red-400">7</div>
        <div className="bg-green-600">8</div>
        <div className="bg-red-400">9</div>
        <div className="bg-green-600">10</div>
      </div>

      {/* Flexbox */}
      <div className="flex justify-center items-center">
        <h1 className="text-[240px] text-amber-500">Hello, world!</h1>
      </div>

      <button className="btn btn-soft btn-error">tester</button>

      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">daisyUI</a>
        </div>
        <div className="flex-none">
          <ul className="menu menu-horizontal px-1">
            <li>
              <a>Link</a>
            </li>
            <li>
              <details>
                <summary>Parent</summary>
                <ul className="bg-base-100 rounded-t-none p-2">
                  <li>
                    <a>Link 1</a>
                  </li>
                  <li>
                    <a>Link 2</a>
                  </li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default HomePage;
