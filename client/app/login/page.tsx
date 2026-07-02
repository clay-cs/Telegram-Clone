'use client'

import Image from 'next/image'
import { useState } from 'react'

import { Input } from '@/components/ui/input'
import telegramIcon from '@/public/telegram-icon.webp'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#111111] p-6 flex items-center justify-center">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center ">
          <Image src={telegramIcon} alt="Telegram" width={96} height={96} />
        </div>

        <h1 className="mb-2 text-3xl font-semibold text-white">Telegram</h1>
        <p className="mb-6 text-sm text-slate-400">Please enter your email address</p>

        <div className="space-y-4">
          <div>
            <label className="block text-left text-xs font-medium text-slate-400 mb-2">
              Country
            </label>
            <select className="w-full rounded-lg border border-slate-700 bg-transparent px-4 py-3 text-left text-sm text-slate-100 placeholder:text-slate-500 focus-visible:border-slate-500">
              <option>Uzbekistan</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Germany</option>
              <option>India</option>
            </select>
          </div>

          <div>
            <label className="block text-left text-xs font-medium text-slate-400 mb-2">
              Your email addess
            </label>
            <Input
              type="tel"
              placeholder="example@gmail.com"
              className="w-full rounded-lg border border-slate-700 bg-transparent px-4 py-5 text-sm text-slate-100 placeholder:text-slate-500"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              id="keep"
              type="checkbox"
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="keep" className="text-sm text-slate-300">
              Keep me signed in
            </label>
          </div>

          <div className="mt-6 space-y-4"></div>
        </div>
      </div>
    </div>
  )
}
