/**
 * Booking API Data Layer
 * Handles all booking-related API calls and mock data
 */

export class BookingApi {
  constructor() {
    this.mockDelay = 500; // Simulate network delay

    // Mock data for services
    this.services = [
      { id: 'consultation', name: 'Consultation', managerId: 'dr-smith', duration: 30 },
      { id: 'repair', name: 'Repair Service', managerId: 'john-doe', duration: 90 },
      { id: 'maintenance', name: 'Maintenance', managerId: 'jane-wilson', duration: 60 },
      { id: 'installation', name: 'Installation', managerId: 'mike-brown', duration: 120 },
      { id: 'other', name: 'Other', managerId: 'dr-smith', duration: 60 },
    ];

    // Mock data for managers
    this.managers = [
      { id: 'dr-smith', name: 'Dr. Smith', services: ['consultation', 'other'] },
      { id: 'john-doe', name: 'John Doe', services: ['repair'] },
      { id: 'jane-wilson', name: 'Jane Wilson', services: ['maintenance'] },
      { id: 'mike-brown', name: 'Mike Brown', services: ['installation'] },
    ];
  }

  /**
   * Generate mock time slots for a given date
   */
  generateMockSlots(date, duration = 60) {
    const slots = [];
    const baseHour = 9; // 9 AM
    const slotsPerHour = 60 / duration;
    const totalSlots = 8 * slotsPerHour;

    // Generate deterministic "randomness" based on date to ensure consistency
    const dateHash = date.split('-').reduce((acc, val) => acc + parseInt(val), 0);

    // Determine booking probability for this specific date (0-100%)
    // This creates variation: some days are fully booked, some have many slots, etc.
    const dayBookingRate = (dateHash % 11) * 10; // 0%, 10%, 20%, ..., 100%

    for (let i = 0; i < totalSlots; i++) {
      const totalMinutes = baseHour * 60 + i * duration;
      const hour = Math.floor(totalMinutes / 60);
      const minute = totalMinutes % 60;
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;

      // Use deterministic booking status based on date booking rate and slot index
      const slotSeed = (dateHash * 31 + i * 17) % 100; // Pseudo-random 0-99
      const booked = slotSeed < dayBookingRate;

      slots.push({
        id: `slot-${date}-${time}`,
        time,
        booked,
        date,
      });
    }

    return slots;
  }

  /**
   * Fetch available slots for a given date
   */
  async getAvailableSlots(date, duration = 60) {
    await this.delay(this.mockDelay);

    try {
      const slots = this.generateMockSlots(date, duration);
      return {
        success: true,
        data: slots,
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch available slots',
      };
    }
  }

  /**
   * Check if a date has any available (non-booked) slots
   */
  async hasAvailableSlots(date, duration = 60) {
    try {
      const slots = this.generateMockSlots(date, duration);
      return slots.some((slot) => !slot.booked);
    } catch (error) {
      return false;
    }
  }

  /**
   * Get dates with available slots in a date range
   * @param {Date} startDate - Start of range
   * @param {Date} endDate - End of range
   * @param {number} duration - Slot duration
   * @returns {Promise<string[]>} Array of date strings (YYYY-MM-DD) with available slots
   */
  async getAvailableDates(startDate, endDate, duration = 60) {
    const availableDates = [];
    const currentDate = new Date(startDate);
    const end = new Date(endDate);

    while (currentDate <= end) {
      const dateStr = currentDate.toISOString().split('T')[0];
      if (await this.hasAvailableSlots(dateStr, duration)) {
        availableDates.push(dateStr);
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return availableDates;
  }

  /**
   * Get available date ranges (alias for getAvailableDates for compatibility)
   */
  async getAvailableDateRanges(startDate, endDate, duration = 60) {
    return this.getAvailableDates(startDate, endDate, duration);
  }

  /**
   * Submit a booking
   */
  async submitBooking(bookingData) {
    await this.delay(this.mockDelay);

    try {
      const result = {
        success: true,
        bookingId: `BK-${Date.now()}`,
        message: 'Booking confirmed successfully',
        data: bookingData,
      };
      return result;
    } catch (error) {
      return {
        success: false,
        error: 'Failed to confirm booking',
      };
    }
  }

  /**
   * Get available services
   */
  async getServices() {
    await this.delay(this.mockDelay);

    try {
      return {
        success: true,
        data: this.services,
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch services',
      };
    }
  }

  /**
   * Get available managers
   */
  async getManagers() {
    await this.delay(this.mockDelay);

    try {
      return {
        success: true,
        data: this.managers,
      };
    } catch (error) {
      return {
        success: false,
        error: 'Failed to fetch managers',
      };
    }
  }

  /**
   * Helper function to simulate network delay
   */
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const bookingApi = new BookingApi();
