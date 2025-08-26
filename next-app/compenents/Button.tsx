"use client"

export function Button () {
    function handler () {
        console.log("Sign In");
    }
    return (
    <button onClick={handler} className="bg-black text-white px-4 py-2 rounded justify-center items-center center ">
    Sign In
    </button>
    )
}