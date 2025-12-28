import type { NodeKind, NodeMetadata } from "./CreateWorkflow";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useState } from "react";




const SUPPORTED_TRIGGERS = [{
  id: "timer",
  title : "Timer",
  description : "Run this trigger every x seconds/minutes"
},{
  id : "price-trigger",
  title: "Price Trigger" , 
  description : "Runs whenever the price goes above or below a certain number for an asset"
}]

export const TriggerSheet = ({
  onSelect
}: {
  onSelect : (kind:NodeKind, metadata:NodeMetadata) => void
}) => {

  const [metadata , setMetaData] = useState({});
  return (
    <Sheet open={true}>
      <SheetTrigger asChild>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Trigger</SheetTitle>
          <SheetDescription>
            Select the type of trigger that you need . Click save when you&apos;re done.
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a fruit" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      
                      {SUPPORTED_TRIGGERS.map((item) => (
                        <>
                          {/*Fix ui*/}
                          {/* <SelectLabel>{item.title}</SelectLabel> */}
                          <SelectItem onSelect={() => onSelect(
                            item.id,
                            metadata
                          )}  value={item.id}>{item.title}</SelectItem>
                        </>
                        )
                      )}
                    </SelectGroup>
                  </SelectContent>
                </Select>
          </SheetDescription>
        </SheetHeader>

        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}