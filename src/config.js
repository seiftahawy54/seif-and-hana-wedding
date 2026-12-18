// عدّل بيانات الدعوة من هنا
export const invitation = {
  groom: 'سيف',
  bride: 'هنا',
  groomEn: 'Seif',
  brideEn: 'Hana',
  // Ceremony start in Cairo time (EET, UTC+2 in March) so the countdown is right in any timezone
  date: '2027-03-12T19:00:00+02:00',
  dateText: 'الجمعة ١٢ مارس ٢٠٢٧',
  dateShort: '12 . 03 . 2027',
  // English date block
  dateEn: { weekday: 'Friday', day: '12', month: 'March', year: '2027', time: '7:00 PM' },
  hijriText: '٤ شوال ١٤٤٨ هـ',
  hijriEn: '4 Shawwal 1448 AH',
  timeText: 'الساعة السابعة مساءً',
  venue: 'قاعة ديفا',
  address: '',
  mapUrl: 'https://maps.app.goo.gl/spc9f7VTXqZ8R1eH8',
  // Google Calendar event window (local Cairo time)
  calendar: { start: '20270312T190000', end: '20270312T230000', timeZone: 'Africa/Cairo' },
  // برنامج الحفل — عدّل الأوقات والفقرات كما تريد
  program: [
    // icon: 'arch' | 'rings' | 'moon'
    { time: '٧:٠٠ م', title: 'استقبال الضيوف', note: 'أهلاً وسهلاً بكم', icon: 'arch' },
    { time: '٧:٣٠ م', title: 'عقد القران', note: 'على سنة الله ورسوله', icon: 'rings' },
    { time: '٩:٣٠ م', title: 'الدعاء والختام', note: 'بارك الله لهما', icon: 'moon' },
  ],
}
