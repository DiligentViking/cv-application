export const DEV = {
  generalInfo: {
    firstName: 'John',
    lastName: 'Do-er',
    email: 'lifedoer@protontorpedo.com',
    phone: '333-1234-7777',
  },
  schoolStuff: [
    {
      id: crypto.randomUUID().slice(0, 7),
      studyTitle: 'General Studies',
      studyPlace: "Mr Mill's Schools",
      studyDate: '2010-2011',
    },
    {
      id: crypto.randomUUID().slice(0, 7),
      studyTitle: 'Cell Biology',
      studyPlace: 'Miller Academy',
      studyDate: '2012-2016',
    },
  ],
  practicalExp: [
    {
      id: crypto.randomUUID().slice(0, 7),
      title: 'Chickfila',
      position: 'burger flipper',
      description: 'flippin burgers',
      date: '2026-2026',
    },
  ],
};
