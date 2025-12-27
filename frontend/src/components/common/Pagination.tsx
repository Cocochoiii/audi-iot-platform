import { ChevronLeft, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

interface PaginationProps {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-center gap-2">
      <button onClick={() => onPageChange(page - 1)} disabled={page === 1} className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"><ChevronLeft size={20} /></button>
      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((pageNum) => (
        <button key={pageNum} onClick={() => onPageChange(pageNum)} className={clsx('w-10 h-10 rounded-lg font-medium', page === pageNum ? 'bg-audi-red text-white' : 'hover:bg-gray-100')}>{pageNum}</button>
      ))}
      <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages} className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"><ChevronRight size={20} /></button>
    </div>
  )
}
