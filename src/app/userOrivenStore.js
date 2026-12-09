import { create } from "zustand";
import { spacesApi } from "../features/spaces/api/spacesApi";
import { bookingsApi } from "../features/bookings/api/bookingsApi";
import { membershipApi } from "../features/membership/api/membershipApi";

const INITIAL_FILTERS = {
  search: "",
  category: "All",
  maxPrice: 250,
  minCapacity: 1,
};

export const useOrivenStore = create((set, get) => ({
  // Data State
  spaces: [],
  bookings: [],
  memberships: [],
  isLoading: false,
  error: null,

  // Filter State
  filters: { ...INITIAL_FILTERS },

  // Notification Toast State
  toast: null,

  showToast: (message, type = "success") => {
    set({ toast: { message, type } });
    setTimeout(() => {
      set({ toast: null });
    }, 4000);
  },

  clearToast: () => set({ toast: null }),

  // Load all initial data from db.json
  fetchInitialData: async () => {
    set({ isLoading: true, error: null });
    try {
      const [spaces, bookings, memberships] = await Promise.all([
        spacesApi.getAll(),
        bookingsApi.getAll(),
        membershipApi.getAll(),
      ]);
      set({ spaces, bookings, memberships, isLoading: false });
    } catch (err) {
      set({
        error: "Unable to connect to Oriven API. Make sure json-server is running on port 3001.",
        isLoading: false,
      });
    }
  },

  // Filter Actions
  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),

  resetFilters: () => set({ filters: { ...INITIAL_FILTERS } }),

  // Booking Actions
  createBooking: async (bookingPayload) => {
    const newBooking = await bookingsApi.create({
      ...bookingPayload,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    });
    set((state) => ({
      bookings: [newBooking, ...state.bookings],
    }));
    get().showToast(`Reservation confirmed for ${newBooking.spaceName}!`);
    return newBooking;
  },

  cancelBooking: async (id) => {
    await bookingsApi.remove(id);
    set((state) => ({
      bookings: state.bookings.filter((item) => item.id !== id),
    }));
    get().showToast("Reservation has been cancelled.", "info");
  },

  // Tour Request Action
  submitTourRequest: async (tourPayload) => {
    const saved = await membershipApi.requestTour({
      ...tourPayload,
      submittedAt: new Date().toISOString(),
    });
    get().showToast("Private tour scheduled! Our concierge will email you shortly.");
    return saved;
  },
}));