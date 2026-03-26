import { motion, AnimatePresence } from 'framer-motion';
import React from 'react';

interface Column {
  header: string;
  width: string; 
  align?: 'left' | 'center' | 'right';
}

interface DataTableProps<T> {
  columns: Column[];
  data: T[];
  renderRow: (item: T) => React.ReactNode;
}

export default function DataTable<T>({ columns, data, renderRow }: DataTableProps<T>) {
return (

<div className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-gray-100 overflow-hidden">

<div className="overflow-x-auto">

<table className="w-full border-collapse min-w-225">

<thead>
<tr className="bg-gray-200 border-b border-gray-100">

{columns.map((col, i) => (

<th
key={i}
className={`p-5 text-[13px] uppercase text-[#2A8A42] ${col.width}
${col.align === 'right'
? 'text-right'
: col.align === 'left'
? 'text-left'
: 'text-center'
}`}
>

{col.header}

</th>

))}

</tr>
</thead>

<tbody className="divide-y divide-gray-50">

<AnimatePresence mode="popLayout">

{data.map((item, index) => (

<motion.tr
// eslint-disable-next-line @typescript-eslint/no-explicit-any
key={(item as any).id || index}
layout
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
className="group hover:bg-green-50/30 transition-colors"
>

{renderRow(item)}

</motion.tr>

))}

</AnimatePresence>

</tbody>

</table>

</div>

</div>

);
}