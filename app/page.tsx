"use client";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { useEffect, useState } from "react";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function Home() {
  const [date, setDate] = useState<Date>();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (date) {
      console.log("Date changed:", format(date, "PPP"));
    }
  }, [date]);

  return (
    <div className="p-10 flex gap-4">
      <div>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" data-empty={!date} className="data-[empty=true]:text-muted-foreground w-70 justify-start text-left font-normal">
              <CalendarIcon />
              {date ? format(date, "dd/MM/yyyy") : <span className="">Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar mode="single" selected={date} onSelect={setDate} selectedDate={date}  />
          </PopoverContent>
        </Popover>
      </div>
      <button
        onClick={() => {
          console.log(date);
        }}
      >
        asdf
      </button>
    </div>
  );
}
