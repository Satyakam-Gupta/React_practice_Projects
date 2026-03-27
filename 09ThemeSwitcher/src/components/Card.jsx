import React from 'react'

export default function Card() {
    return (
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-600 dark:border-gray-700">
            <img className="p-8 rounded-t-lg" src="./1.jpg" alt="product_image1" />
            <div className="px-5 pb-5">
                <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                    Hi There! <br />
                    This is a simple Theme Switcher App
                </h5>
            </div>
        </div>
    );
}
