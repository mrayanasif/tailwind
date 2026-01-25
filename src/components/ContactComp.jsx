import React from 'react'
 import FooterComp from './FooterComp'
export default function ContactComp() {
  return (
    <div>
     
       <section id='contact'>
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
      
        <div className="bg-black text-white p-10 md:w-1/3 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-gray-400 mb-8">
            Have questions about our Winter Collection or sizing? We're here to help.
          </p>
          <div className="space-y-4 text-sm">
            <p>Street-8 Park View, KHI</p>
            <p> +92 3356 5896</p>
            <p> support@trendytunes.com</p>
          </div>
        </div>

        <div className="p-10 md:w-2/3">
          <form className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name</label>
              <input 
                type="text" 
                placeholder="Enter Your Name" 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="someonen@example.com" 
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="123456789    " 
                  className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea 
                rows="4" 
                placeholder="How can we help you?" 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
              ></textarea>
            </div>

            <button className="w-full bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-800 transform active:scale-[0.98] transition duration-200">
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
        </section>
            <FooterComp/>
    </div>

  )
}
