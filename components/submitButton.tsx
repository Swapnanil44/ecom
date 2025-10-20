import React from 'react'
import { useFormStatus } from 'react-dom'
import { Button } from './ui/button';

function SubmitButton() {
    const {pending} = useFormStatus();
  return (
    <Button 
      type="submit"
      disabled={pending}

    //className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? "Saving..." : "Save Address"}
    </Button>
  )
}

export default SubmitButton