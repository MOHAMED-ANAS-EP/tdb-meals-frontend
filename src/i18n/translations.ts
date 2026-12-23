export type Language = 'en' | 'ml';

export interface Translations {
  brandTitle: string;
  brandSubtitle: string;
  skipToMain: string;
  navOrderMeals: string;
  navStaffOrders: string;
  footerNote: string;
  langToggleLabel: string;
  orderPageTitle: string;
  orderPageSubtitle: string;
  pilgrimCentre: string;
  searchMeals: string;
  searchMealsPlaceholder: string;
  clearSearch: string;
  clearMealSearch: string;
  availableMeals: string;
  pureVeg: string;
  add: string;
  yourCart: string;
  clearAll: string;
  cartEmptyHint: string;
  each: string;
  remove: string;
  total: string;
  viewCart: string;
  mealInCart: string;
  mealsInCart: string;
  formHeading: string;
  formSubtitle: string;
  pilgrimName: string;
  pilgrimNamePlaceholder: string;
  phoneNumber: string;
  phonePlaceholder: string;
  diningHall: string;
  selectDiningHall: string;
  loadingDiningHalls: string;
  mealDate: string;
  placeOrder: string;
  placingOrder: string;
  addMealsToOrder: string;
  confirmedHeading: string;
  confirmedSubtitle: string;
  orderNumber: string;
  pilgrim: string;
  orderSummary: string;
  totalPaid: string;
  placeAnotherOrder: string;
  viewStaffOrders: string;
  staffHeading: string;
  staffSubtitle: string;
  filterStatus: string;
  statusAll: string;
  statusConfirmed: string;
  statusCancelled: string;
  searchByPhone: string;
  rowsPerPage: string;
  clearFilters: string;
  previous: string;
  next: string;
  showingRange: (start: number, end: number, total: number) => string;
  pageOf: (page: number, totalPages: number) => string;
  cancel: string;
  cancelOrder: string;
  cancelling: string;
  tryAgain: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandTitle: 'Travancore Devaswom Board',
    brandSubtitle: 'Pure Vegetarian Meal Coupon Pre-Order',
    skipToMain: 'Skip to main content',
    navOrderMeals: 'Order Meals',
    navStaffOrders: 'Staff Orders',
    footerNote: 'Travancore Devaswom Board · Strictly Vegetarian Dining Halls',
    langToggleLabel: 'Select language',
    orderPageTitle: 'Pre-Order Vegetarian Meal Coupons',
    orderPageSubtitle:
      'Choose a Travancore Devaswom Board pilgrim centre to browse available pure vegetarian meals and prices. Only active meal types are displayed for ordering.',
    pilgrimCentre: 'Pilgrim Centre',
    searchMeals: 'Search Meals',
    searchMealsPlaceholder: 'Search e.g. Veg Lunch, Breakfast…',
    clearSearch: 'Clear search',
    clearMealSearch: 'Clear meal search',
    availableMeals: 'Available Meals',
    pureVeg: 'Pure Veg',
    add: 'Add',
    yourCart: 'Your Meal Cart',
    clearAll: 'Clear all',
    cartEmptyHint: 'No meals added yet. Select vegetarian meal coupons from the list to build your order.',
    each: 'each',
    remove: 'Remove',
    total: 'Total',
    viewCart: 'View cart',
    mealInCart: 'meal in cart',
    mealsInCart: 'meals in cart',
    formHeading: 'Pilgrim & Dining Details',
    formSubtitle: 'All fields are required to reserve your meal coupon.',
    pilgrimName: 'Pilgrim Name',
    pilgrimNamePlaceholder: 'e.g. Aravind Nair',
    phoneNumber: 'Phone Number',
    phonePlaceholder: '10-digit mobile number',
    diningHall: 'Dining Hall',
    selectDiningHall: 'Select a dining hall',
    loadingDiningHalls: 'Loading dining halls…',
    mealDate: 'Meal Date',
    placeOrder: 'Place order',
    placingOrder: 'Placing order…',
    addMealsToOrder: 'Add meals to place order',
    confirmedHeading: 'Meal Coupon Confirmed',
    confirmedSubtitle: 'Present this order number at the dining hall counter on your meal date.',
    orderNumber: 'Order Number',
    pilgrim: 'Pilgrim',
    orderSummary: 'Order Summary',
    totalPaid: 'Total Paid',
    placeAnotherOrder: 'Place another order',
    viewStaffOrders: 'View staff orders',
    staffHeading: 'Dining Hall Staff Orders',
    staffSubtitle:
      'Look up pre-ordered meal coupons by date, status, or pilgrim phone number. Filters and page position are preserved in the URL across refreshes.',
    filterStatus: 'Status',
    statusAll: 'All statuses',
    statusConfirmed: 'Confirmed',
    statusCancelled: 'Cancelled',
    searchByPhone: 'Search by Phone',
    rowsPerPage: 'Rows per page',
    clearFilters: 'Clear filters',
    previous: 'Previous',
    next: 'Next',
    showingRange: (start, end, total) => `Showing ${start}–${end} of ${total} orders`,
    pageOf: (page, totalPages) => `Page ${page} of ${totalPages}`,
    cancel: 'Cancel',
    cancelOrder: 'Cancel order',
    cancelling: 'Cancelling…',
    tryAgain: 'Try again',
  },
  ml: {
    brandTitle: 'തിരുവിതാംകൂർ ദേവസ്വം ബോർഡ്',
    brandSubtitle: 'സസ്യാഹാര ഭക്ഷണ കൂപ്പൺ മുൻകൂർ ബുക്കിംഗ്',
    skipToMain: 'പ്രധാന ഉള്ളടക്കത്തിലേക്ക് പോകുക',
    navOrderMeals: 'ഭക്ഷണം ഓർഡർ',
    navStaffOrders: 'സ്റ്റാഫ് ഓർഡറുകൾ',
    footerNote: 'തിരുവിതാംകൂർ ദേവസ്വം ബോർഡ് · സമ്പൂർണ്ണ സസ്യാഹാര ഭക്ഷണശാലകൾ',
    langToggleLabel: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    orderPageTitle: 'സസ്യാഹാര ഭക്ഷണ കൂപ്പണുകൾ മുൻകൂർ ഓർഡർ ചെയ്യാം',
    orderPageSubtitle:
      'ലഭ്യമായ സസ്യാഹാര ഭക്ഷണങ്ങളും വിലയും കാണാൻ ഒരു തീർത്ഥാടന കേന്ദ്രം തിരഞ്ഞെടുക്കുക. സജീവമായ ഭക്ഷണ ഇനങ്ങൾ മാത്രമേ ഇവിടെ കാണിക്കുകയുള്ളൂ.',
    pilgrimCentre: 'തീർത്ഥാടന കേന്ദ്രം',
    searchMeals: 'ഭക്ഷണം തിരയുക',
    searchMealsPlaceholder: 'ഉദാ: Veg Lunch, Breakfast…',
    clearSearch: 'തിരച്ചിൽ മായ്ക്കുക',
    clearMealSearch: 'ഭക്ഷണ തിരച്ചിൽ മായ്ക്കുക',
    availableMeals: 'ലഭ്യമായ ഭക്ഷണങ്ങൾ',
    pureVeg: 'സസ്യാഹാരം',
    add: 'ചേർക്കുക',
    yourCart: 'നിങ്ങളുടെ ഭക്ഷണ കാർട്ട്',
    clearAll: 'എല്ലാം മായ്ക്കുക',
    cartEmptyHint: 'ഇതുവരെ ഭക്ഷണങ്ങൾ ചേർത്തിട്ടില്ല. പട്ടികയിൽ നിന്ന് സസ്യാഹാര കൂപ്പണുകൾ തിരഞ്ഞെടുക്കുക.',
    each: 'വീതം',
    remove: 'നീക്കുക',
    total: 'ആകെ തുക',
    viewCart: 'കാർട്ട് കാണുക',
    mealInCart: 'ഇനം കാർട്ടിൽ',
    mealsInCart: 'ഇനങ്ങൾ കാർട്ടിൽ',
    formHeading: 'തീർത്ഥാടക, ഭക്ഷണശാല വിവരങ്ങൾ',
    formSubtitle: 'കൂപ്പൺ ഉറപ്പാക്കാൻ എല്ലാ വിവരങ്ങളും നിർബന്ധമാണ്.',
    pilgrimName: 'തീർത്ഥാടകന്റെ പേര്',
    pilgrimNamePlaceholder: 'ഉദാ: അരവിന്ദ് നായർ',
    phoneNumber: 'ഫോൺ നമ്പർ',
    phonePlaceholder: '10 അക്ക മൊബൈൽ നമ്പർ',
    diningHall: 'ഭക്ഷണശാല',
    selectDiningHall: 'ഭക്ഷണശാല തിരഞ്ഞെടുക്കുക',
    loadingDiningHalls: 'ഭക്ഷണശാലകൾ ലോഡ് ചെയ്യുന്നു…',
    mealDate: 'ഭക്ഷണ തീയതി',
    placeOrder: 'ഓർഡർ നൽകുക',
    placingOrder: 'ഓർഡർ നൽകുന്നു…',
    addMealsToOrder: 'ഓർഡർ നൽകാൻ ഭക്ഷണം ചേർക്കുക',
    confirmedHeading: 'ഭക്ഷണ കൂപ്പൺ സ്ഥിരീകരിച്ചു',
    confirmedSubtitle: 'ഭക്ഷണ തീയതിയിൽ ഈ ഓർഡർ നമ്പർ ഭക്ഷണശാല കൗണ്ടറിൽ കാണിക്കുക.',
    orderNumber: 'ഓർഡർ നമ്പർ',
    pilgrim: 'തീർത്ഥാടകൻ',
    orderSummary: 'ഓർഡർ സംഗ്രഹം',
    totalPaid: 'ആകെ അടച്ചത്',
    placeAnotherOrder: 'മറ്റൊരു ഓർഡർ നൽകുക',
    viewStaffOrders: 'സ്റ്റാഫ് ഓർഡറുകൾ കാണുക',
    staffHeading: 'ഭക്ഷണശാല സ്റ്റാഫ് ഓർഡറുകൾ',
    staffSubtitle:
      'തീയതി, നില, അല്ലെങ്കിൽ ഫോൺ നമ്പർ ഉപയോഗിച്ച് മുൻകൂർ ഓർഡറുകൾ പരിശോധിക്കുക. ഫിൽട്ടറുകളും പേജും URL-ൽ സൂക്ഷിക്കപ്പെടും.',
    filterStatus: 'നില',
    statusAll: 'എല്ലാ നിലകളും',
    statusConfirmed: 'സ്ഥിരീകരിച്ചത്',
    statusCancelled: 'റദ്ദാക്കിയത്',
    searchByPhone: 'ഫോൺ നമ്പർ തിരയുക',
    rowsPerPage: 'ഒരു പേജിൽ വരികൾ',
    clearFilters: 'ഫിൽട്ടറുകൾ മായ്ക്കുക',
    previous: 'മുൻപേ',
    next: 'അടുത്തത്',
    showingRange: (start, end, total) => `ആകെ ${total} ഓർഡറുകളിൽ ${start}–${end} കാണിക്കുന്നു`,
    pageOf: (page, totalPages) => `പേജ് ${page} / ${totalPages}`,
    cancel: 'റദ്ദാക്കുക',
    cancelOrder: 'ഓർഡർ റദ്ദാക്കുക',
    cancelling: 'റദ്ദാക്കുന്നു…',
    tryAgain: 'വീണ്ടും ശ്രമിക്കുക',
  },
};
