import React, { useState } from 'react'
import {PlusSquare} from 'lucide-react'
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from '../../components/ui/button';
const AddResume = () => {

    const [openDialog,setOpenDialog] = useState(false);

  return (
    <div>
    <div className='p-14 py-24 border items-center flex justify-center bg-secondary
    round-lg h-[280px] hover:scale-105 transition-all hover:shadow-md'
    onClick={()=>setOpenDialog(true)}>
        <PlusSquare/>
        </div>
        <Dialog open = {openDialog}>

  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create New Resume</DialogTitle>
      <DialogDescription>
        <p>Add title for Your Resume </p>
         <Input className='mt-2' placeholder = "Ex.Full Stack resume"/>
      </DialogDescription>
      <div className='flex justify-end gap-5 '>
        <Button variant="ghost" onClick={()=>setOpenDialog(false)}>Cancel</Button>
        <Button>Create</Button>
      </div>
    </DialogHeader>
  </DialogContent>
</Dialog>
    </div>
  )
}

export default AddResume