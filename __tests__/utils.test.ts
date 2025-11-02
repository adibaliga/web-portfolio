import { cn, formatDate, calculateDuration } from '@/lib/utils'

describe('Utils', () => {
  describe('cn', () => {
    it('should merge class names correctly', () => {
      expect(cn('foo', 'bar')).toBe('foo bar')
      expect(cn('foo', null, 'bar')).toBe('foo bar')
      expect(cn('foo', undefined, 'bar')).toBe('foo bar')
    })

    it('should handle conditional classes', () => {
      expect(cn('foo', true && 'bar', false && 'baz')).toBe('foo bar')
    })
  })

  describe('formatDate', () => {
    it('should format date correctly', () => {
      const date = '2022-03-01'
      const formatted = formatDate(date)
      expect(formatted).toMatch(/March 2022/)
    })
  })

  describe('calculateDuration', () => {
    it('should calculate duration correctly', () => {
      const start = '2022-01-01'
      const end = '2023-01-01'
      const duration = calculateDuration(start, end)
      expect(duration).toBe('1 year')
    })

    it('should handle present end date', () => {
      const start = '2022-01-01'
      const duration = calculateDuration(start, null)
      expect(duration).toMatch(/\d+ (year|month)/)
    })
  })
})

