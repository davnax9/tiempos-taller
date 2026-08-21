"use client"

import { useState } from "react"
import { Combobox } from "@headlessui/react"
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid"

type SearchableSelectProps<T> = {
  name: string
  label: string
  items: T[]
  valueKey: keyof T
  labelKey: keyof T
  defaultValue?: T[keyof T]
  placeholder?: string
}

export default function SearchableSelect<T>({name,label,items,valueKey,labelKey,defaultValue,placeholder = "Buscar..."}: SearchableSelectProps<T>) {

  const initialItem = items.find(item => item[valueKey] === defaultValue) ?? null

  const [selected, setSelected] = useState<T | null>(initialItem)

  const [query, setQuery] = useState("")

  const filteredItems =
    query === "" ? items : items.filter(item => String(item[labelKey]).toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="space-y-2">
      <Combobox value={selected} onChange={setSelected}>
        <Combobox.Label className="block text-sm font-semibold text-slate-700">{label}</Combobox.Label>
        <div className="relative">
          <Combobox.Input className="block w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 pr-10 text-slate-800 outline-none transition focus:border-green-600
              focus:ring-2 focus:ring-green-100" displayValue={(item: T | null) => item ? String(item[labelKey]) : ""} onChange={(event) => setQuery(event.target.value)} placeholder={placeholder}
          />
          <Combobox.Button className="absolute inset-y-0 right-0 flex items-center px-3"><ChevronUpDownIcon className="h-5 w-5 text-gray-400" /></Combobox.Button>
          <Combobox.Options className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 shadow-lg ring-1 ring-black/5">
            {filteredItems.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500">No se encontraron resultados</div>) : (
              filteredItems.map(item => (
                <Combobox.Option key={String(item[valueKey])} value={item} className={({ active }) =>`relative cursor-pointer select-none px-4 py-2 text-sm ${
                      active ? "bg-green-700 text-white" : "text-gray-900"}`}
                >
                  {({ selected }) => (
                    <>
                      <span className={selected ? "font-semibold" : "font-normal"}>{String(item[labelKey])}</span>
                      {selected && (<CheckIcon className="absolute right-4 h-5 w-5" />)}
                    </>
                  )}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </div>
        
        <input type="hidden" name={name} value={selected ? String(selected[valueKey]) : ""} />
      </Combobox>
    </div>
  )
}