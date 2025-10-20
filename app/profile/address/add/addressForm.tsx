"use client"

import React, { useActionState, useEffect } from 'react'
import { createAddress } from '@/lib/actions/address.actions'
import { AddressFormState } from '@/lib/types/address.types'

// Import shadcn components
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import SubmitButton from '@/components/submitButton'
import { toast } from 'sonner'

export default function AddressForm() {
    const addressFormState: AddressFormState = {
        message: null,
        success: false
    }
    
    // You are using useActionState, which is correct for new React versions.
    // Removed the unused 'useFormState' import.
    const [state, formAction] = useActionState(createAddress, addressFormState)

    useEffect(()=>{
        if(state.message){
            toast(state.message)
        }
    },[state])
    return (
        <form action={formAction} className="space-y-4">
            {/* Street */}
            <div className="space-y-2">
                <Label htmlFor="street">Street</Label>
                <Input
                    type="text"
                    id="street"
                    name="street"
                    required
                />
                {state.errors?.street && (
                    <p className="text-sm text-destructive">{state.errors.street[0]}</p>
                )}
            </div>

            {/* City */}
            <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <Input
                    type="text"
                    id="city"
                    name="city"
                    required
                />
                {state.errors?.city && (
                    <p className="text-sm text-destructive">{state.errors.city[0]}</p>
                )}
            </div>

            {/* State */}
            <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input
                    type="text"
                    id="state"
                    name="state"
                    required
                />
                {state.errors?.state && (
                    <p className="text-sm text-destructive">{state.errors.state[0]}</p>
                )}
            </div>

            {/* Zip Code */}
            <div className="space-y-2">
                <Label htmlFor="zipCode">Zip Code</Label>
                <Input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    required
                />
                {state.errors?.zipCode && (
                    <p className="text-sm text-destructive">{state.errors.zipCode[0]}</p>
                )}
            </div>

            {/* Country */}
            <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Input
                    type="text"
                    id="country"
                    name="country"
                    required
                />
                {state.errors?.country && (
                    <p className="text-sm text-destructive">{state.errors.country[0]}</p>
                )}
            </div>

            {/* Is Default Checkbox */}
            <div className="flex items-center space-x-2 pt-2">
                <Checkbox
                    id="isDefault"
                    name="isDefault"
                />
                <Label
                    htmlFor="isDefault"
                    className="text-sm font-normal leading-none" // Use standard label styling
                >
                    Make this my default address
                </Label>
            </div>

            {/* Submit Button */}
            <SubmitButton />

            {/* Display Server Messages */}
            {state.message && (
                <p className={`text-sm ${state.success ? 'text-green-600' : 'text-destructive'}`}>
                    {state.message}
                </p>
            )}
        </form>
    )
}