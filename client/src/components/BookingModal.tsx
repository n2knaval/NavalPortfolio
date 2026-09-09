import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";

// Lunch: 12:00 PM – 3:00 PM excluded
const TIME_SLOTS = [
  "11:00 AM", "11:30 AM",
  "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM",
  "05:00 PM", "05:30 PM",
];

function getNowIST(): Date {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 5.5 * 3600000);
}

function parseSlotToMinutes(slot: string): number {
  const [time, meridiem] = slot.split(" ");
  const [h, m] = time.split(":").map(Number);
  let hours = h;
  if (meridiem === "PM" && h !== 12) hours += 12;
  if (meridiem === "AM" && h === 12) hours = 0;
  return hours * 60 + m;
}

function isSlotPast(date: Date, slot: string): boolean {
  const nowIST = getNowIST();
  const sameDay =
    date.getFullYear() === nowIST.getFullYear() &&
    date.getMonth() === nowIST.getMonth() &&
    date.getDate() === nowIST.getDate();
  if (!sameDay) return false;
  const nowMinutes = nowIST.getHours() * 60 + nowIST.getMinutes();
  return parseSlotToMinutes(slot) <= nowMinutes;
}

// Convert IST slot → UTC ISO string (YYYYMMDDTHHmmssZ)
// IST = UTC+5:30, so subtract 5h30m = 19800 seconds
function toUTCStr(date: Date, slot: string, extraMinutes = 0): string {
  const [time, meridiem] = slot.split(" ");
  const [h, m] = time.split(":").map(Number);
  let hours = h;
  if (meridiem === "PM" && h !== 12) hours += 12;
  if (meridiem === "AM" && h === 12) hours = 0;

  // Build a Date in IST: treat date as local-wall-clock date at IST time
  const totalMinIST = hours * 60 + m + extraMinutes;
  const istMs =
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) +
    totalMinIST * 60000 -
    5.5 * 3600000; // subtract IST offset to get UTC

  const d = new Date(istMs);
  // Strip everything but digits and the "T" separator to get an iCal UTC stamp.
  // NOTE: keep this as [^\dT] rather than a class listing dash/colon/dot --
  // Tailwind's content scanner would read that class as an arbitrary property
  // and emit invalid CSS.
  return d.toISOString().replace(/[^\dT]/g, "").slice(0, 15) + "Z";
}

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BookingModal({ open, onOpenChange }: BookingModalProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
    setSelectedDate(null);
    setSelectedTime(null);
  }

  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
    setSelectedDate(null);
    setSelectedTime(null);
  }

  function isDayPast(date: Date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return d < t;
  }

  function handleConfirm() {
    if (!selectedDate || !selectedTime) return;
    const start = toUTCStr(selectedDate, selectedTime, 0);
    const end = toUTCStr(selectedDate, selectedTime, 30);
    const dateLabel = selectedDate.toLocaleDateString("en-IN", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    });
    const details = encodeURIComponent(
      `Meeting with Naval Kishore\nDate: ${dateLabel}\nTime: ${selectedTime} IST\n\nScheduled via navalKishore.com`
    );
    const url = [
      "https://calendar.google.com/calendar/r/eventedit",
      `?text=Meeting+with+Naval+Kishore`,
      `&dates=${start}/${end}`,
      `&add=n2k.naval%40gmail.com`,
      `&details=${details}`,
    ].join("");
    window.open(url, "_blank");
    onOpenChange(false);
  }

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const calendarCells: (number | null)[] = Array(firstDay).fill(null);
  for (let i = 1; i <= daysInMonth; i++) calendarCells.push(i);

  const allSlotsGone = selectedDate
    ? TIME_SLOTS.every(s => isSlotPast(selectedDate, s))
    : false;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden">
        <DialogTitle className="sr-only">Book a Meeting with Naval Kishore</DialogTitle>
        <DialogDescription className="sr-only">
          Select a date and time slot to schedule a 30-minute meeting. Available Monday to Friday,
          11:00–11:30 AM and 3:00–5:30 PM IST.
        </DialogDescription>

        <div className="bg-gradient-to-br from-[#0B1B32] to-[#1a2744] p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#6C63FF]/20">
              <Calendar className="h-5 w-5 text-[#00E0FF]" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-white text-base">Book a Meeting</h3>
              <p className="text-xs text-white/60">Mon–Fri · 11–11:30 AM & 3–6 PM IST · Lunch excluded</p>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-3">
              <button onClick={prevMonth} className="p-1 rounded hover:bg-muted transition-colors" data-testid="button-prev-month">
                <ChevronLeft className="h-4 w-4 text-muted-foreground" />
              </button>
              <span className="font-semibold text-sm text-foreground">
                {MONTHS[viewMonth]} {viewYear}
              </span>
              <button onClick={nextMonth} className="p-1 rounded hover:bg-muted transition-colors" data-testid="button-next-month">
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-1">
              {DAYS.map(d => (
                <div key={d} className="text-center text-xs font-medium text-muted-foreground py-1">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((day, i) => {
                if (!day) return <div key={`empty-${i}`} />;
                const date = new Date(viewYear, viewMonth, day);
                const isWeekend = date.getDay() === 0 || date.getDay() === 6;
                const past = isDayPast(date);
                const isSelected = selectedDate?.toDateString() === date.toDateString();
                const disabled = isWeekend || past;

                return (
                  <button
                    key={day}
                    disabled={disabled}
                    onClick={() => { setSelectedDate(date); setSelectedTime(null); }}
                    data-testid={`button-day-${day}`}
                    className={`
                      text-xs rounded-md py-1.5 font-medium transition-all
                      ${disabled ? "text-muted-foreground/30 cursor-not-allowed" : "hover-elevate cursor-pointer"}
                      ${isSelected ? "bg-[#6C63FF] text-white" : disabled ? "" : "text-foreground"}
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedDate && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">Select a time slot (IST)</span>
              </div>
              {allSlotsGone ? (
                <p className="text-xs text-muted-foreground text-center py-3">
                  No slots remaining for today. Please pick another day.
                </p>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  {TIME_SLOTS.map(slot => {
                    const past = isSlotPast(selectedDate, slot);
                    return (
                      <button
                        key={slot}
                        disabled={past}
                        onClick={() => !past && setSelectedTime(slot)}
                        data-testid={`button-slot-${slot.replace(/\s|:/g, "-")}`}
                        className={`
                          text-xs py-2 rounded-md font-medium border transition-all
                          ${past
                            ? "border-border text-muted-foreground/30 cursor-not-allowed"
                            : selectedTime === slot
                              ? "bg-[#6C63FF] text-white border-[#6C63FF]"
                              : "border-border text-foreground hover-elevate"
                          }
                        `}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {selectedDate && selectedTime && (
            <div className="bg-muted/50 rounded-lg p-3 text-sm">
              <p className="text-foreground font-medium">
                {selectedDate.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
              </p>
              <p className="text-muted-foreground">{selectedTime} IST · 30 minutes · Google Meet</p>
            </div>
          )}

          <Button
            className="w-full bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] text-white border-0"
            disabled={!selectedDate || !selectedTime}
            onClick={handleConfirm}
            data-testid="button-confirm-booking"
          >
            Confirm & Open Google Calendar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
