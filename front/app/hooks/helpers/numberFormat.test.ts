import { useNumberFormat } from "@/hooks/helpers/useNumberFormat";
import { describe, expect, it } from 'vitest'

describe('Should format numbers', () => {

    const number = 5000.00
    const formattedNumber = useNumberFormat(number)

    it('Should formatted number with currency EUR-GB', () => {
        expect(formattedNumber).toBe('€5,000.00')
    })

})