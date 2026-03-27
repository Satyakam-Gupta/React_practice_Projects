import React from 'react'

function Card(props) {
  return (
    <div className="w-80 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm hover:shadow-md transition mb-3">
  <img
    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
    alt="card"
    className="h-40 w-full object-cover"
  />

  <div className="p-5">
    <h2 className="text-lg font-semibold text-zinc-900">
      {props.name}
    </h2>

    <p className="mt-2 text-sm text-zinc-600">
      Simple image card inspired by devui.io style.
    </p>

    <button className="mt-4 rounded-md bg-zinc-900 px-4 py-2 text-sm text-white hover:bg-zinc-800">
      {props.btnText || "Visit Me"}
    </button>
  </div>
</div>
  )
}

export default Card