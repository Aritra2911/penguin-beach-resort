"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Rooms } from "@/components/sections/Rooms";
import { Amenities } from "@/components/sections/Amenities";
import { Dining } from "@/components/sections/Dining";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Page() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [prefillRoom, setPrefillRoom] = useState<string | undefined>(undefined);

  function openBooking(room?: string) {
    setPrefillRoom(room);
    setBookingOpen(true);
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onBookNow={openBooking} />
      <Hero onBookNow={() => openBooking()} />
      <About />
      <Rooms onBookNow={openBooking} />
      <Amenities />
      <Dining />
      <Gallery />
      <Testimonials />
      <Contact onBookNow={() => openBooking()} />
      <Footer />

      <BookingModal
        open={bookingOpen}
        prefillRoom={prefillRoom}
        onClose={() => setBookingOpen(false)}
      />
      <WhatsAppButton />
    </div>
  );
}

