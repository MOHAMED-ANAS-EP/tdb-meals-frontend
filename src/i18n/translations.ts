export type Language = 'en' | 'ml' | 'ta' | 'kn' | 'hi';

export interface LanguageOption {
  code: Language;
  nativeLabel: string;
}

export const LANGUAGE_OPTIONS: ReadonlyArray<LanguageOption> = [
  { code: 'en', nativeLabel: 'English' },
  { code: 'ml', nativeLabel: 'മലയാളം' },
  { code: 'ta', nativeLabel: 'தமிழ்' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ' },
  { code: 'hi', nativeLabel: 'हिन्दी' },
];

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
  ta: {
    brandTitle: 'திருவிதாங்கூர் தேவசம் வாரியம்',
    brandSubtitle: 'சைவ உணவு கூப்பன் முன்பதிவு',
    skipToMain: 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்',
    navOrderMeals: 'உணவு ஆர்டர்',
    navStaffOrders: 'பணியாளர் ஆர்டர்கள்',
    footerNote: 'திருவிதாங்கூர் தேவசம் வாரியம் · முழுமையான சைவ உணவகங்கள்',
    langToggleLabel: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    orderPageTitle: 'சைவ உணவு கூப்பன்களை முன்பதிவு செய்யுங்கள்',
    orderPageSubtitle:
      'கிடைக்கும் சைவ உணவுகள் மற்றும் விலைகளைப் பார்க்க ஒரு புனிதத் தலத்தைத் தேர்ந்தெடுக்கவும். செயல்பாட்டில் உள்ள உணவு வகைகள் மட்டுமே காட்டப்படும்.',
    pilgrimCentre: 'புனிதத் தலம்',
    searchMeals: 'உணவுகளைத் தேடு',
    searchMealsPlaceholder: 'உதா: Veg Lunch, Breakfast…',
    clearSearch: 'தேடலை அழி',
    clearMealSearch: 'உணவுத் தேடலை அழி',
    availableMeals: 'கிடைக்கும் உணவுகள்',
    pureVeg: 'சைவம்',
    add: 'சேர்',
    yourCart: 'உங்கள் உணவு கூடை',
    clearAll: 'அனைத்தையும் அழி',
    cartEmptyHint: 'இதுவரை உணவுகள் எதுவும் சேர்க்கப்படவில்லை. பட்டியலிலிருந்து சைவ கூப்பன்களைத் தேர்ந்தெடுக்கவும்.',
    each: 'ஒன்றுக்கு',
    remove: 'நீக்கு',
    total: 'மொத்தம்',
    viewCart: 'கூடையைக் காண்க',
    mealInCart: 'உணவு கூடையில்',
    mealsInCart: 'உணவுகள் கூடையில்',
    formHeading: 'பக்தர் மற்றும் உணவக விவரங்கள்',
    formSubtitle: 'உணவு கூப்பனை முன்பதிவு செய்ய அனைத்து விவரங்களும் அவசியம்.',
    pilgrimName: 'பக்தர் பெயர்',
    pilgrimNamePlaceholder: 'உதா: அரவிந்த் நாயர்',
    phoneNumber: 'தொலைபேசி எண்',
    phonePlaceholder: '10 இலக்க கைபேசி எண்',
    diningHall: 'உணவுக் கூடம்',
    selectDiningHall: 'உணவுக் கூடத்தைத் தேர்ந்தெடுக்கவும்',
    loadingDiningHalls: 'உணவுக் கூடங்கள் ஏற்றப்படுகின்றன…',
    mealDate: 'உணவுத் தேதி',
    placeOrder: 'ஆர்டர் செய்யவும்',
    placingOrder: 'ஆர்டர் செய்யப்படுகிறது…',
    addMealsToOrder: 'ஆர்டர் செய்ய உணவைச் சேர்க்கவும்',
    confirmedHeading: 'உணவு கூப்பன் உறுதிசெய்யப்பட்டது',
    confirmedSubtitle: 'உங்கள் உணவுத் தேதியில் இந்த ஆர்டர் எண்ணை உணவுக் கூட கவுண்டரில் காண்பிக்கவும்.',
    orderNumber: 'ஆர்டர் எண்',
    pilgrim: 'பக்தர்',
    orderSummary: 'ஆர்டர் சுருக்கம்',
    totalPaid: 'மொத்தம் செலுத்தியது',
    placeAnotherOrder: 'மற்றொரு ஆர்டர் செய்யவும்',
    viewStaffOrders: 'பணியாளர் ஆர்டர்களைக் காண்க',
    staffHeading: 'உணவுக் கூட பணியாளர் ஆர்டர்கள்',
    staffSubtitle:
      'தேதி, நிலை அல்லது தொலைபேசி எண் மூலம் முன்பதிவு ஆர்டர்களைப் பார்க்கலாம். வடிகட்டிகள் மற்றும் பக்கம் URL இல் சேமிக்கப்படும்.',
    filterStatus: 'நிலை',
    statusAll: 'அனைத்து நிலைகளும்',
    statusConfirmed: 'உறுதிசெய்யப்பட்டது',
    statusCancelled: 'ரத்துசெய்யப்பட்டது',
    searchByPhone: 'தொலைபேசி மூலம் தேடு',
    rowsPerPage: 'பக்கத்திற்கு வரிசைகள்',
    clearFilters: 'வடிகட்டிகளை அழி',
    previous: 'முந்தையது',
    next: 'அடுத்தது',
    showingRange: (start, end, total) => `மொத்தம் ${total} ஆர்டர்களில் ${start}–${end} காட்டப்படுகிறது`,
    pageOf: (page, totalPages) => `பக்கம் ${page} / ${totalPages}`,
    cancel: 'ரத்து செய்',
    cancelOrder: 'ஆர்டரை ரத்து செய்',
    cancelling: 'ரத்து செய்யப்படுகிறது…',
    tryAgain: 'மீண்டும் முயற்சிக்கவும்',
  },
  kn: {
    brandTitle: 'ತಿರುವಾಂಕೂರು ದೇವಸ್ವಂ ಮಂಡಳಿ',
    brandSubtitle: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಊಟದ ಕೂಪನ್ ಮುಂಗಡ ಬುಕಿಂಗ್',
    skipToMain: 'ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ತೆರಳಿ',
    navOrderMeals: 'ಊಟ ಆರ್ಡರ್',
    navStaffOrders: 'ಸಿಬ್ಬಂದಿ ಆರ್ಡರ್‌ಗಳು',
    footerNote: 'ತಿರುವಾಂಕೂರು ದೇವಸ್ವಂ ಮಂಡಳಿ · ಸಂಪೂರ್ಣ ಸಸ್ಯಾಹಾರಿ ಭೋಜನಾಲಯಗಳು',
    langToggleLabel: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    orderPageTitle: 'ಸಸ್ಯಾಹಾರಿ ಊಟದ ಕೂಪನ್‌ಗಳನ್ನು ಮುಂಗಡ ಆರ್ಡರ್ ಮಾಡಿ',
    orderPageSubtitle:
      'ಲಭ್ಯವಿರುವ ಸಸ್ಯಾಹಾರಿ ಊಟಗಳು ಮತ್ತು ಬೆಲೆಗಳನ್ನು ನೋಡಲು ಯಾತ್ರಾ ಕೇಂದ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ. ಸಕ್ರಿಯ ಊಟದ ಆಯ್ಕೆಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತದೆ.',
    pilgrimCentre: 'ಯಾತ್ರಾ ಕೇಂದ್ರ',
    searchMeals: 'ಊಟ ಹುಡುಕಿ',
    searchMealsPlaceholder: 'ಉದಾ: Veg Lunch, Breakfast…',
    clearSearch: 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ',
    clearMealSearch: 'ಊಟದ ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ',
    availableMeals: 'ಲಭ್ಯವಿರುವ ಊಟಗಳು',
    pureVeg: 'ಸಸ್ಯಾಹಾರಿ',
    add: 'ಸೇರಿಸಿ',
    yourCart: 'ನಿಮ್ಮ ಊಟದ ಕಾರ್ಟ್',
    clearAll: 'ಎಲ್ಲವನ್ನೂ ತೆರವುಗೊಳಿಸಿ',
    cartEmptyHint: 'ಇನ್ನೂ ಯಾವುದೇ ಊಟವನ್ನು ಸೇರಿಸಿಲ್ಲ. ಪಟ್ಟಿಯಿಂದ ಸಸ್ಯಾಹಾರಿ ಕೂಪನ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    each: 'ಒಂದಕ್ಕೆ',
    remove: 'ತೆಗೆದುಹಾಕಿ',
    total: 'ಒಟ್ಟು',
    viewCart: 'ಕಾರ್ಟ್ ನೋಡಿ',
    mealInCart: 'ಊಟ ಕಾರ್ಟ್‌ನಲ್ಲಿದೆ',
    mealsInCart: 'ಊಟಗಳು ಕಾರ್ಟ್‌ನಲ್ಲಿವೆ',
    formHeading: 'ಯಾತ್ರಿಕ ಮತ್ತು ಭೋಜನಾಲಯ ವಿವರಗಳು',
    formSubtitle: 'ಕೂಪನ್ ಕಾಯ್ದಿರಿಸಲು ಎಲ್ಲಾ ವಿವರಗಳು ಕಡ್ಡಾಯವಾಗಿವೆ.',
    pilgrimName: 'ಯಾತ್ರಿಕರ ಹೆಸರು',
    pilgrimNamePlaceholder: 'ಉದಾ: ಅರವಿಂದ್ ನಾಯರ್',
    phoneNumber: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    phonePlaceholder: '10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    diningHall: 'ಭೋಜನಾಲಯ',
    selectDiningHall: 'ಭೋಜನಾಲಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    loadingDiningHalls: 'ಭೋಜನಾಲಯಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
    mealDate: 'ಊಟದ ದಿನಾಂಕ',
    placeOrder: 'ಆರ್ಡರ್ ಮಾಡಿ',
    placingOrder: 'ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ…',
    addMealsToOrder: 'ಆರ್ಡರ್ ಮಾಡಲು ಊಟ ಸೇರಿಸಿ',
    confirmedHeading: 'ಊಟದ ಕೂಪನ್ ದೃಢೀಕರಿಸಲಾಗಿದೆ',
    confirmedSubtitle: 'ನಿಮ್ಮ ಊಟದ ದಿನಾಂಕದಂದು ಭೋಜನಾಲಯ ಕೌಂಟರ್‌ನಲ್ಲಿ ಈ ಆರ್ಡರ್ ಸಂಖ್ಯೆಯನ್ನು ತೋರಿಸಿ.',
    orderNumber: 'ಆರ್ಡರ್ ಸಂಖ್ಯೆ',
    pilgrim: 'ಯಾತ್ರಿಕ',
    orderSummary: 'ಆರ್ಡರ್ ಸಾರಾಂಶ',
    totalPaid: 'ಒಟ್ಟು ಪಾವತಿಸಿದ ಮೊತ್ತ',
    placeAnotherOrder: 'ಮತ್ತೊಂದು ಆರ್ಡರ್ ಮಾಡಿ',
    viewStaffOrders: 'ಸಿಬ್ಬಂದಿ ಆರ್ಡರ್‌ಗಳನ್ನು ನೋಡಿ',
    staffHeading: 'ಭೋಜನಾಲಯ ಸಿಬ್ಬಂದಿ ಆರ್ಡರ್‌ಗಳು',
    staffSubtitle:
      'ದಿನಾಂಕ, ಸ್ಥಿತಿ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆಯ ಮೂಲಕ ಮುಂಗಡ ಆರ್ಡರ್‌ಗಳನ್ನು ಹುಡುಕಿ. ಫಿಲ್ಟರ್‌ಗಳು ಮತ್ತು ಪುಟವು URL ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.',
    filterStatus: 'ಸ್ಥಿತಿ',
    statusAll: 'ಎಲ್ಲಾ ಸ್ಥಿತಿಗಳು',
    statusConfirmed: 'ದೃಢೀಕರಿಸಲಾಗಿದೆ',
    statusCancelled: 'ರದ್ದುಗೊಳಿಸಲಾಗಿದೆ',
    searchByPhone: 'ಫೋನ್ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ',
    rowsPerPage: 'ಪ್ರತಿ ಪುಟಕ್ಕೆ ಸಾಲುಗಳು',
    clearFilters: 'ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ',
    previous: 'ಹಿಂದಿನದು',
    next: 'ಮುಂದಿನದು',
    showingRange: (start, end, total) => `ಒಟ್ಟು ${total} ಆರ್ಡರ್‌ಗಳಲ್ಲಿ ${start}–${end} ತೋರಿಸಲಾಗುತ್ತಿದೆ`,
    pageOf: (page, totalPages) => `ಪುಟ ${page} / ${totalPages}`,
    cancel: 'ರದ್ದುಮಾಡಿ',
    cancelOrder: 'ಆರ್ಡರ್ ರದ್ದುಮಾಡಿ',
    cancelling: 'ರದ್ದುಮಾಡಲಾಗುತ್ತಿದೆ…',
    tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  },
  hi: {
    brandTitle: 'त्रावणकोर देवस्वोम बोर्ड',
    brandSubtitle: 'शुद्ध शाकाहारी भोजन कूपन प्री-ऑर्डर',
    skipToMain: 'मुख्य सामग्री पर जाएँ',
    navOrderMeals: 'भोजन ऑर्डर',
    navStaffOrders: 'स्टाफ ऑर्डर',
    footerNote: 'त्रावणकोर देवस्वोम बोर्ड · पूर्णतः शाकाहारी भोजनालय',
    langToggleLabel: 'भाषा चुनें',
    orderPageTitle: 'शाकाहारी भोजन कूपन पहले से बुक करें',
    orderPageSubtitle:
      'उपलब्ध शुद्ध शाकाहारी भोजन और मूल्य देखने के लिए तीर्थ केंद्र चुनें। केवल सक्रिय भोजन विकल्प ही प्रदर्शित किए जाते हैं।',
    pilgrimCentre: 'तीर्थ केंद्र',
    searchMeals: 'भोजन खोजें',
    searchMealsPlaceholder: 'उदा: Veg Lunch, Breakfast…',
    clearSearch: 'खोज साफ़ करें',
    clearMealSearch: 'भोजन खोज साफ़ करें',
    availableMeals: 'उपलब्ध भोजन',
    pureVeg: 'शाकाहारी',
    add: 'जोड़ें',
    yourCart: 'आपकी भोजन कार्ट',
    clearAll: 'सभी हटाएँ',
    cartEmptyHint: 'अभी कोई भोजन नहीं जोड़ा गया है। सूची से शाकाहारी कूपन चुनें।',
    each: 'प्रति',
    remove: 'हटाएँ',
    total: 'कुल राशि',
    viewCart: 'कार्ट देखें',
    mealInCart: 'भोजन कार्ट में',
    mealsInCart: 'भोजन कार्ट में',
    formHeading: 'तीर्थयात्री एवं भोजनालय विवरण',
    formSubtitle: 'कूपन आरक्षित करने के लिए सभी विवरण आवश्यक हैं।',
    pilgrimName: 'तीर्थयात्री का नाम',
    pilgrimNamePlaceholder: 'उदा: अरविंद नायर',
    phoneNumber: 'फ़ोन नंबर',
    phonePlaceholder: '10 अंकों का मोबाइल नंबर',
    diningHall: 'भोजनालय',
    selectDiningHall: 'भोजनालय चुनें',
    loadingDiningHalls: 'भोजनालय लोड हो रहे हैं…',
    mealDate: 'भोजन तिथि',
    placeOrder: 'ऑर्डर करें',
    placingOrder: 'ऑर्डर हो रहा है…',
    addMealsToOrder: 'ऑर्डर करने के लिए भोजन जोड़ें',
    confirmedHeading: 'भोजन कूपन कन्फर्म हो गया',
    confirmedSubtitle: 'अपनी भोजन तिथि पर यह ऑर्डर नंबर भोजनालय काउंटर पर दिखाएँ।',
    orderNumber: 'ऑर्डर नंबर',
    pilgrim: 'तीर्थयात्री',
    orderSummary: 'ऑर्डर सारांश',
    totalPaid: 'कुल भुगतान',
    placeAnotherOrder: 'एक और ऑर्डर करें',
    viewStaffOrders: 'स्टाफ ऑर्डर देखें',
    staffHeading: 'भोजनालय स्टाफ ऑर्डर',
    staffSubtitle:
      'तिथि, स्थिति या फ़ोन नंबर से पूर्व-बुक किए गए ऑर्डर खोजें। फ़िल्टर और पेज URL में सहेजे रहते हैं।',
    filterStatus: 'स्थिति',
    statusAll: 'सभी स्थितियाँ',
    statusConfirmed: 'कन्फर्म',
    statusCancelled: 'रद्द',
    searchByPhone: 'फ़ोन नंबर से खोजें',
    rowsPerPage: 'प्रति पेज पंक्तियाँ',
    clearFilters: 'फ़िल्टर हटाएँ',
    previous: 'पिछला',
    next: 'अगला',
    showingRange: (start, end, total) => `कुल ${total} ऑर्डर में से ${start}–${end} दिखाए जा रहे हैं`,
    pageOf: (page, totalPages) => `पेज ${page} / ${totalPages}`,
    cancel: 'रद्द करें',
    cancelOrder: 'ऑर्डर रद्द करें',
    cancelling: 'रद्द किया जा रहा है…',
    tryAgain: 'पुनः प्रयास करें',
  },
};
