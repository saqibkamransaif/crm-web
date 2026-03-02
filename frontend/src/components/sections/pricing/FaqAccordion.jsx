import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

export default function FaqAccordion({ items }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <Disclosure key={index}>
          {({ open }) => (
            <div
              className={`rounded-2xl border transition-colors duration-200 overflow-hidden ${
                open
                  ? 'bg-surface-800 border-brand-500/60'
                  : 'bg-surface-800 border-surface-600 hover:border-surface-500'
              }`}
            >
              <DisclosureButton className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset">
                <span className="text-white font-semibold text-base leading-snug">
                  {item.question}
                </span>
                <ChevronDownIcon
                  className={`w-5 h-5 shrink-0 text-gray-400 transition-transform duration-300 ${
                    open ? 'rotate-180 text-brand-400' : ''
                  }`}
                  strokeWidth={2}
                />
              </DisclosureButton>

              <DisclosurePanel
                transition
                className="px-6 pb-5 text-gray-400 text-sm leading-relaxed origin-top transition duration-200 ease-out data-[closed]:-translate-y-2 data-[closed]:opacity-0"
              >
                {item.answer}
              </DisclosurePanel>
            </div>
          )}
        </Disclosure>
      ))}
    </div>
  );
}
