import React from 'react'

export default function FooterComp() {
  return (
    <div>
        <footer class="bg-black border-t py-12 px-10">
        <div class="flex flex-col md:flex-row justify-between items-center gap-8">
            <div class="text-xl font-bold text-white">Trendy Tunes</div>
            <div class="flex space-x-6 text-gray-400 text-sm">
                <a href="#">Terms</a>
                <a href="#">Privacy</a>
                <a href="#">Instagram</a>
                <a href="#">Twitter</a>
            </div>
            <div class="text-gray-500 text-xs">
                © 2026 trendytunes. All rights reserved.
            </div>
        </div>
    </footer>
    </div>
  )
}
