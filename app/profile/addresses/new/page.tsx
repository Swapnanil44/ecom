import React from 'react'
import AddressForm from '../../../../components/forms/addressForm'

// Import shadcn Card components
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

function AddressFromPage() {
    return (
        <div className='flex min-h-screen w-full items-center justify-center p-4'>
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="text-2xl">Add New Address</CardTitle>
                    <CardDescription>
                        Fill out the form below to save a new address to your account.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <AddressForm />
                </CardContent>
            </Card>
        </div>
    )
}

export default AddressFromPage