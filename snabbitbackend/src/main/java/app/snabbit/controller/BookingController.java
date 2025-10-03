package app.snabbit.controller;

import app.snabbit.model.Booking;
import app.snabbit.service.BookingService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class BookingController {
    private final BookingService bookingService;
    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }
    @PostMapping("/admin/booking")
    public Booking saveBooking(@RequestBody Booking booking)
    {
        return bookingService.saveBooking(booking);
    }
    @GetMapping("/admin/booking")
    public List<Booking> getAllBooking()
    {
        return bookingService.getbooking();
    }
    @PutMapping("/admin/booking/{bookingid}")
    public Booking updateBooking(@PathVariable("bookingid") String bookingid, @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        return bookingService.updateBooking(bookingid, status);
    }
}