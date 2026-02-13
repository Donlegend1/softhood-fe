"use client";
import { Edit2Icon, Trash, View } from "lucide-react";

interface Column {
  key: string;
  label: string;
}

interface TableProps {
  title?: string;
  columns: Column[];
  data: any[];
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
}

export default function Table({
  title,
  columns,
  data,
  onEdit,
  onDelete,
}: TableProps) {
  return (
    <div className='m-5 rounded-2xl border border-gray-200 bg-white shadow-sm'>
      {/* Header */}
      {title && (
        <div className='px-6 py-4 border-b bg-gray-50 rounded-t-2xl'>
          <h2 className='text-lg font-semibold text-gray-800 tracking-tight'>
            {title}
          </h2>
        </div>
      )}

      <div className='overflow-x-auto'>
        <table className='w-full text-sm'>
          <thead className='bg-gray-100 sticky top-0 z-10'>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className='px-6 py-3 text-left font-medium text-gray-600 uppercase tracking-wide'
                >
                  {col.label}
                </th>
              ))}

              {(onEdit || onDelete) && (
                <th className='px-6 py-3 text-right font-medium text-gray-600 uppercase tracking-wide'>
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className='px-6 py-12 text-center text-gray-400'
                >
                  No data available
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr
                  key={row.id ?? i}
                  className={`
                    border-t
                    ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    hover:bg-blue-50/60
                    transition-colors
                  `}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className='px-6 py-4 text-gray-700 font-medium'
                    >
                      {row[col.key] ?? i+1}
                    </td>
                  ))}

                  <td className='px-6 py-4'>
                    <div className="flex justify-end items-center">
                      <a  href={`/dashboard/users/${row.id}`} className='p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition'>
                        <View size={16} />
                      </a>
                      {(onEdit || onDelete) && (
                        <div className='flex justify-end gap-3'>
                          {onEdit && (
                            <button
                              onClick={() => onEdit(row)}
                              className='p-2 rounded-lg hover:bg-blue-100 text-blue-600 transition'
                            >
                              <Edit2Icon size={16} />
                            </button>
                          )}

                          {onDelete && (
                            <button
                              onClick={() => onDelete(row)}
                              className='p-2 rounded-lg hover:bg-red-100 text-red-600 transition'
                            >
                              <Trash color='#ff0f0f' size={16} />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
