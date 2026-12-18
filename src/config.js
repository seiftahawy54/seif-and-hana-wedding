// عدّل بيانات الدعوة من هنا
export const invitation = {
  groom: 'سيف',
  bride: 'هنا',
  groomEn: 'Seif',
  brideEn: 'Hana',
  // Ceremony start in Cairo time (EET, UTC+2 in March) so the countdown is right in any timezone
  date: '2027-03-12T19:30:00+02:00',
  dateText: 'الجمعة ١٢ مارس ٢٠٢٧',
  dateShort: '12 . 03 . 2027',
  // English date block (classic invitation layout)
  dateEn: { weekday: 'Friday', day: '12', month: 'March', year: '2027', time: '7:30 PM' },
  hijriText: '٤ شوال ١٤٤٨ هـ',
  timeText: 'الساعة السابعة والنصف مساءً',
  venue: 'قاعة مسجد نوال الدجوي',
  address: '', // optional extra line under the venue name
  mapUrl: 'https://maps.app.goo.gl/NgqoNV2cquz59UqX8',
  // Google Calendar event window (local Cairo time)
  calendar: { start: '20270312T193000', end: '20270312T233000', timeZone: 'Africa/Cairo' },
  // برنامج الحفل — عدّل الأوقات والفقرات كما تريد
  program: [
    // icon: 'arch' | 'rings' | 'moon'
    { time: '٧:٣٠ م', title: 'استقبال الضيوف', note: 'أهلاً وسهلاً بكم', icon: 'arch' },
    { time: '٧:٣٠ م', title: 'عقد القران', note: 'على سنة الله ورسوله', icon: 'rings' },
    { time: '٩:٣٠ م', title: 'الدعاء والختام', note: 'بارك الله لهما', icon: 'moon' },
  ],
}
